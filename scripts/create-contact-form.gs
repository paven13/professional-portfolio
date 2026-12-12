// Run once at https://script.google.com, ideally signed in as the address below.
// It creates the contact form, emails every response to that address, and logs a
// pre-filled link containing the IDs for siteContent.contact.googleForm.
var ENQUIRY_EMAIL = 'varvizofficial@gmail.com';
function createContactForm() {
  var form = FormApp.create('VARVIZ — Project Enquiries');
  var items = [
    form.addTextItem().setTitle('Name'),
    form.addTextItem().setTitle('Email'),
    form.addTextItem().setTitle('Project Type'),
    form.addParagraphTextItem().setTitle('Message'),
  ];
  // newer accounts create forms unpublished, which would reject submissions
  if (form.supportsAdvancedResponderPermissions()) form.setPublished(true);
  var sample = form.createResponse();
  ['NAME', 'EMAIL', 'TYPE', 'MESSAGE'].forEach(function (value, i) {
    sample.withItemResponse(items[i].createResponse(value));
  });
  ScriptApp.newTrigger('emailResponse').forForm(form).onFormSubmit().create();
  Logger.log('Send this link: ' + sample.toPrefilledUrl());
  Logger.log('Responses: ' + form.getEditUrl());
}

function emailResponse(e) {
  var body = e.response.getItemResponses().map(function (r) {
    return r.getItem().getTitle() + ': ' + r.getResponse();
  }).join('\n\n');
  MailApp.sendEmail(ENQUIRY_EMAIL, 'New project enquiry from your website', body);
}
