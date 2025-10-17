import { LightningElement, track, wire } from 'lwc';
import createAccount from '@salesforce/apex/AccountServiceClass.createAccount';
import getAccounts from '@salesforce/apex/AccountServiceClass.getAccounts';
import updateAccounts from '@salesforce/apex/AccountServiceClass.updateAccounts';
import deleteAccount from '@salesforce/apex/AccountServiceClass.deleteAccount';
import { refreshApex } from '@salesforce/apex';

export default class Account extends LightningElement {
    @track accName = '';
    @track phone = '';
    @track industry = '';
    @track message = '';
    @track accounts;
    wiredAccounts;
    draftValues = [];

    // Datatable columns
    columns = [
        { label: 'Name', fieldName: 'Name', editable: true },
        { label: 'Phone', fieldName: 'Phone', editable: true },
        { label: 'Industry', fieldName: 'Industry', editable: true },
        {
            type: 'button',
            typeAttributes: {
                label: 'Delete',
                name: 'delete',
                variant: 'destructive'
            }
        }
    ];

    // Wire to fetch accounts
    @wire(getAccounts)
    wiredAccs(result) {
        this.wiredAccounts = result;
        if (result.data) {
            this.accounts = result.data;
        } else if (result.error) {
            this.message = '❌ Error fetching accounts';
        }
    }

    handleName(event) { this.accName = event.target.value; }
    handlePhone(event) { this.phone = event.target.value; }
    handleIndustry(event) { this.industry = event.target.value; }

    // Create Account
    createAccount() {
        createAccount({ accName: this.accName, phone: this.phone, industry: this.industry })
            .then(() => {
                this.message = '✅ Account Created';
                this.accName = '';
                this.phone = '';
                this.industry = '';
                return refreshApex(this.wiredAccounts);
            })
            .catch(error => {
                this.message = '❌ Error: ' + error.body.message;
            });
    }

    // Handle row action (delete)
    handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;
        if (actionName === 'delete') {
            this.deleteAccount(row.Id);
        }
    }

    deleteAccount(accId) {
        deleteAccount({ accId })
            .then(() => {
                this.message = '✅ Account Deleted';
                return refreshApex(this.wiredAccounts);
            })
            .catch(error => {
                this.message = '❌ Error: ' + error.body.message;
            });
    }

    // Handle inline edit save (update multiple rows at once)
    handleSave(event) {
        const updatedFields = event.detail.draftValues;

        updateAccounts({ accountsToUpdate: updatedFields })
            .then(() => {
                this.message = '✅ Accounts Updated';
                this.draftValues = [];
                return refreshApex(this.wiredAccounts);
            })
            .catch(error => {
                this.message = '❌ Error: ' + error.body.message;
            });
    }
}
