import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationComponent implements OnInit {

  @Input() message = '';
  @Input() type : 'success' | 'error' | 'warning' | 'info' = 'info';
  @Output() closeNotification = new EventEmitter<void>();
  visible : boolean = true;

  private hideTimeout: any;

  constructor() { } 

  ngOnInit(): void {
    this.startAutoHide();
  }

  ngOnDestroy(): void {
    this.clearAutoHide(); 
  }


  startAutoHide(): void {
    this.hideTimeout = setTimeout(() => {
      this.hideNotification();
    }, 6000);
  }

  clearAutoHide(): void {
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }
  }

  hideNotification(): void {
    this.visible = false;
    this.message = '';
    this.closeNotification.emit();
  }


  close(): void {
    this.clearAutoHide(); 
    this.hideNotification();
  }
  
}
