import { LightningElement, track } from 'lwc';

export default class Trail extends LightningElement {

    @track student = [{ name: 'Bilwashree', state: 'karnataka', id: 1 },
    { name: 'Nandhini', state: 'kerala', id: 2 }];
}

