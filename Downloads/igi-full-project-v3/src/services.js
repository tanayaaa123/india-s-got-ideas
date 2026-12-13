// Everything that can be booked. Edit titles, prices and points here.
// The server reads this same list to set the price, so a price cannot be changed in the browser.
export const SERVICES=[
 {id:'validate',title:'Validate your idea',price:499,intro:'A 30-minute video call to test your idea.',points:['One 30-minute video call','Honest feedback on your idea','A clear next step']},
 {id:'pitch-deck',title:'Pitch deck',price:4999,intro:'A 30-minute video call to start your pitch deck.',points:['A 10-slide deck for investors','Simple story and clear numbers','One round of changes']},
 {id:'find-your-price',title:'Find your price',price:999,points:['One 30-minute video call','Understand what you should charge','A pricing direction for your product']},
 {id:'funding-ready',title:'Get funding ready',price:1499,points:['One 30-minute video call','Understand what investors look for','Know what you need to prepare']},
 {id:'not-funded',title:'Why am I not getting funded?',price:1999,points:['Review of your existing pitch deck','One 30-minute video call','Clear feedback on what needs fixing']},
 {id:'first-customers',title:'Get your first customers',price:999,points:['One 30-minute video call','Find the right customers to target','A plan to reach your first customers']},
 {id:'grow',title:'Grow your business',price:1499,points:['One 30-minute video call','Identify what’s holding you back','Clear priorities for growth']}];
export const SERVICE=Object.fromEntries(SERVICES.map(s=>[s.id,s]));
export const rupees=n=>n.toLocaleString('en-IN');
