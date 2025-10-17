import { LightningElement, track } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import STUD_OBJECT from '@salesforce/schema/Stud__c';
import NAME_FIELD from '@salesforce/schema/Stud__c.Name';
import EMAIL_FIELD from '@salesforce/schema/Stud__c.Email__c';
import AGE_FIELD from '@salesforce/schema/Stud__c.Age__c';

// Custom Labels
import RequiredName from '@salesforce/label/c.RequiredName';
import InvalidEmail from '@salesforce/label/c.InvalidEmail';
import InvalidAge from '@salesforce/label/c.InvalidAge';
import SuccessMsg from '@salesforce/label/c.SuccessMsg';

export default class StudForm extends LightningElement {
    @track studentName = '';
    @track studentEmail = '';
    @track studentAge = '';
    @track errorMessage = '';
    @track successMessage = '';

    handleChange(event) {
        const field = event.target.name;
        if (field === 'name') this.studentName = event.target.value;
        else if (field === 'email') this.studentEmail = event.target.value;
        else if (field === 'age') this.studentAge = event.target.value;
    }

    handleSave() {
        this.errorMessage = '';
        this.successMessage = '';

        // Validation using Custom Labels
        if (!this.studentName) {
            this.errorMessage = RequiredName;
            return;
        }
        if (!this.studentEmail.includes('@')) {
            this.errorMessage = InvalidEmail;
            return;
        }
        if (this.studentAge <= 0) {
            this.errorMessage = InvalidAge;
            return;
        }

        // Prepare record
        const fields = {};
        fields[NAME_FIELD.fieldApiName] = this.studentName;
        fields[EMAIL_FIELD.fieldApiName] = this.studentEmail;
        fields[AGE_FIELD.fieldApiName] = this.studentAge;

        const recordInput = { apiName: STUD_OBJECT.objectApiName, fields };

        createRecord(recordInput)
            .then(() => {
                this.successMessage = SuccessMsg;
                this.studentName = '';
                this.studentEmail = '';
                this.studentAge = '';
            })
            .catch(error => {
                this.errorMessage = error.body.message;
            });
    }
}
