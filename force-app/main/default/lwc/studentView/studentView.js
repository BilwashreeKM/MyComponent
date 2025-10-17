import { LightningElement, api, wire } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';
import NAME_FIELD from '@salesforce/schema/Student__c.Name';
import AGE_FIELD from '@salesforce/schema/Student__c.Age__c';
import EMAIL_FIELD from '@salesforce/schema/Student__c.Email__c';
import COURSE_FIELD from '@salesforce/schema/Student__c.Course__c';

const FIELDS = [NAME_FIELD, AGE_FIELD, EMAIL_FIELD, COURSE_FIELD];

export default class StudentView extends LightningElement {
    @api recordId;
    student;

    @wire(getRecord, { recordId: '$recordId', fields: FIELDS })
    wiredRecord({ data }) {
        if (data) {
            this.student = {
                Name: data.fields.Name.value,
                Age__c: data.fields.Age__c.value,
                Email__c: data.fields.Email__c.value,
                Course__c: data.fields.Course__c.displayValue
            };
        }
    }

    editStudent() {
        // navigate to edit screen (studentEdit)
    }

    deleteStudent() {
        // open delete modal
    }
}
