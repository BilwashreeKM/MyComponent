

import { LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import STUDENT_OBJECT from '@salesforce/schema/Student__c';
import NAME_FIELD from '@salesforce/schema/Student__c.Name';
import EMAIL_FIELD from '@salesforce/schema/Student__c.Email__c';
import AGE_FIELD from '@salesforce/schema/Student__c.Age__c';
import COURSE_FIELD from '@salesforce/schema/Student__c.Course__c';
import { createRecord } from 'lightning/uiRecordApi';
import SUCCESS_MSG from '@salesforce/label/c.SuccessMsg';

export default class StudentRegistration extends LightningElement {
    @track studentName = '';
    @track email = '';
    @track age = '';
    @track courseId = '';

    handleNameChange(event) {
        this.studentName = event.target.value;
    }

    handleEmailChange(event) {
        this.email = event.target.value;
    }

    handleAgeChange(event) {
        this.age = event.target.value;
    }

    handleCourseChange(event) {
        this.courseId = event.target.value;
    }

    saveStudent() {
        if (!this.studentName || !this.email || !this.age || !this.courseId) {
            this.showToast('Error', 'Please fill all required fields.', 'error');
            return;
        }

        const fields = {};
        fields[NAME_FIELD.fieldApiName] = this.studentName;
        fields[EMAIL_FIELD.fieldApiName] = this.email;
        fields[AGE_FIELD.fieldApiName] = this.age;
        fields[COURSE_FIELD.fieldApiName] = this.courseId;

        const recordInput = { apiName: STUDENT_OBJECT.objectApiName, fields };

        createRecord(recordInput)
            .then(() => {
                this.showToast('Success', SUCCESS_MSG, 'success');
                this.studentName = '';
                this.email = '';
                this.age = '';
                this.courseId = '';
            })
            .catch(error => {
                console.error('Error details:', JSON.stringify(error));
                this.showToast('Error', error.body?.message || 'An error occurred while creating the record.', 'error');
            });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
}
