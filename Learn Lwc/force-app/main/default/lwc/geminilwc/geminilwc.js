import { LightningElement, track } from 'lwc';
import getGeminiResponse from '@salesforce/apex/geminiclass.makeRequest';

export default class geminilwc extends LightningElement {
    @track prompt = '';
    @track response = '';

    handlePromptChange(event) {
        this.prompt = event.target.value;
    }

    async handleSend() {
        this.response = 'Loading...';
        try {
            const res = await getGeminiResponse({ inputFromUser: this.prompt });
            this.response = res;
        } catch (error) {
            this.response = 'Error -: ' + error.body.message;
        }
    }
}