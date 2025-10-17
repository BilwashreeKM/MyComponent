import { LightningElement } from 'lwc';

export default class StudentManager extends LightningElement {
  view = 'list'; // 'list'|'new'|'view'|'edit'
  selectedId = null;

  handleNew() {
    this.selectedId = null;
    this.view = 'new';
  }

  handleListRefresh() {
    // go back to list after create/update/delete
    this.view = 'list';
    // notify list to refresh
    const listCmp = this.template.querySelector('c-student-list');
    if (listCmp && listCmp.refresh) listCmp.refresh();
  }

  handleView(event) {
    this.selectedId = event.detail.studentId;
    this.view = 'view';
  }

  handleEdit(event) {
    this.selectedId = event.detail.studentId;
    this.view = 'edit';
  }

  handleDeleteDone() {
    this.view = 'list';
    const listCmp = this.template.querySelector('c-student-list');
    if (listCmp && listCmp.refresh) listCmp.refresh();
  }
}
