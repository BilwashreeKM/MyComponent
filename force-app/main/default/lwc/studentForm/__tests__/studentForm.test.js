import { LightningElement, track, wire } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import getActiveCourses from '@salesforce/apex/CourseController.getActiveCourses';
import STUDENT_OBJECT from '@salesforce/schema/Student__c';
import NAME_FIELD from '@salesforce/schema/Student__c.Name';
import AGE_FIELD from '@salesforce/schema/Student__c.Age__c';
import EMAIL_FIELD from '@salesforce/schema/Student__c.Email__c';
import COURSE_FIELD from '@salesforce/schema/Student__c.Course__c';

export default class StudentForm extends LightningElement {
    @track name = '';
    @track age = '';
    @track email = '';
    @track courseId = '';
    @track courseOptions = [];

    @wire(getActiveCourses)
    wiredCourses({ data }) {
        if (data) {
            this.courseOptions = data.map(c => ({ label: c.Name, value: c.Id }));
        }
    }

    handleChange(event) {
        const field = event.target.dataset.field;
        this[field] = event.target.value;
    }

    handleCourseChange(event) {
        this.courseId = event.detail.value;
    }

    saveStudent() {
        const fields = {};
        fields[NAME_FIELD.fieldApiName] = this.name;
        fields[AGE_FIELD.fieldApiName] = this.age;
        fields[EMAIL_FIELD.fieldApiName] = this.email;
        fields[COURSE_FIELD.fieldApiName] = this.courseId;

        const recordInput = { apiName: STUDENT_OBJECT.objectApiName, fields };
        createRecord(recordInput)
            .then(() => {
                alert('✅ Student Registered Successfully!');
                this.name = '';
                this.age = '';
                this.email = '';
                this.courseId = '';
            })
            .catch(error => {
                alert('❌ Error: ' + JSON.stringify(error));
            });
    }
}
