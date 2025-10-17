import { LightningElement, api } from 'lwc';
import updateAccount from '@salesforce/apex/AccountController.updateAccount';

export default class Child extends LightningElement {
    @api accountId;   // Parent will pass Account Id
    newName = 'Updated via Child LWC';

    updateAccountHandler() {
        updateAccount({ accountId: this.accountId, newName: this.newName })
            .then(() => {
                console.log('✅ Account updated successfully');
            })
            .catch(error => {
                console.error('❌ Error:', error);
            });
    }
}
