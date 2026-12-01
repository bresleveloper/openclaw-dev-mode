import{t as CronRunReceiptRevisionError}from"./run-receipt.types-wr9kqfot.mjs";
//!src/cron/delivery-attempt-fence.ts
var CronDeliveryAuthorityError=class extends CronRunReceiptRevisionError{constructor(e,t,n,r,i){super(e,t,i);this.jobId=n;this.fence=r}};export{CronDeliveryAuthorityError as t};