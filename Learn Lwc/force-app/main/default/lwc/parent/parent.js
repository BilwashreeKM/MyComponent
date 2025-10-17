import { LightningElement } from 'lwc';

export default class Parent extends LightningElement {
    handleRest(){
        this.template.querySelector('c-child').resetValue();
    }
}
