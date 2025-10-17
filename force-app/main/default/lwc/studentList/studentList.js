import { LightningElement, wire, track } from 'lwc';
import { getListUi } from 'lightning/uiListApi';
import STUDENT_OBJECT from '@salesforce/schema/Student__c';

const COLUMNS = [
    { label: 'Name', fieldName: 'Name', type: 'text' },
    { label: 'Email', fieldName: 'Email__c', type: 'email' },
    { label: 'Course', fieldName: 'Course__c', type: 'text' }
];

export default class StudentList extends LightningElement {
    @track students = [];
    columns = COLUMNS;

    @wire(getListUi, { objectApiName: STUDENT_OBJECT, listViewApiName: 'All' })
    wiredStudents({ data }) {
        if (data) {
            this.students = data.records.records.map(record => ({
                Id: record.id,
                Name: record.fields.Name.value,
                Email__c: record.fields.Email__c.value,
                Course__c: record.fields.Course__c.displayValue
            }));
        }
    }
}
