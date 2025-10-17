import { LightningElement, api, track } from 'lwc';
import { updateRecord } from 'lightning/uiRecordApi';
import STUDENT_OBJECT from '@salesforce/schema/Student__c';
import NAME_FIELD from '@salesforce/schema/Student__c.Name';
import AGE_FIELD from '@salesforce/schema/Student__c.Age__c';
import EMAIL_FIELD from '@salesforce/schema/Student__c.Email__c';
import ID_FIELD from '@salesforce/schema/Student__c.Id';

export default class StudentEdit extends LightningElement {
    @api recordId;
    @track name;
    @track age;
    @track email;

    handleChange(event) {
        const field = event.target.dataset.field;
        this[field] = event.target.value;
    }

    updateStudent() {
        const fields = {};
        fields[ID_FIELD.fieldApiName] = this.recordId;
        fields[NAME_FIELD.fieldApiName] = this.name;
        fields[AGE_FIELD.fieldApiName] = this.age;
        fields[EMAIL_FIELD.fieldApiName] = this.email;

        const recordInput = { fields };
        updateRecord(recordInput)
            .then(() => {
                alert('✅ Student Updated!');
            })
            .catch(error => {
                alert('❌ Error: ' + JSON.stringify(error));
            });
    }

    cancelEdit() {
        // navigate back to list
    }
}
