import { LightningElement, api, track } from 'lwc';
import getAccountDetails from '@salesforce/apex/AccountPublisherController.getAccountDetails';

export default class Publisher extends LightningElement {
    @api recordId;   // Account Id automatically passed in record page
    @track account;

    sendMessage() {
        alert('Message sent from Publisher component!');
    }

    getAccountDetailsHandler() {
        getAccountDetails({ accountId: this.recordId })
            .then(result => {
                this.account = result;
            })
            .catch(error => {
                console.error('Error retrieving account:', error);
            });
    }
}
