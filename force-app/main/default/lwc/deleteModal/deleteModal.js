import { LightningElement, api } from 'lwc';
import { deleteRecord } from 'lightning/uiRecordApi';

export default class DeleteModal extends LightningElement {
    @api recordId;

    closeModal() {
        this.dispatchEvent(new CustomEvent('close'));
    }

    confirmDelete() {
        deleteRecord(this.recordId)
            .then(() => {
                alert('✅ Student Deleted!');
                this.closeModal();
            })
            .catch(error => {
                alert('❌ Error: ' + JSON.stringify(error));
            });
    }
}
