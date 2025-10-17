import { LightningElement, track } from 'lwc';

export default class ModalExample extends LightningElement {
    @track isModalOpen = false; // tracks if modal is visible

    // Open modal
    openModal() {
        this.isModalOpen = true;
    }

    // Close modal
    closeModal() {
        this.isModalOpen = false;
    }
}
