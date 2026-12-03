/*
Session 43 Notes

1- Decorator
The @Component() decorator provide Angular with information about a component,
 such as its selector, template, styles, and imports.

2- Directive
its a separate thing such component we put in it some things
to give them to specific thing.

3- Separation of Concerns
Separation of Concerns means dividing an app into parts where each part has a specific responsibility
For example:
- Components handle the UI(NOT LOGIC).
- Services handle business logic and data by apis.
- Models define data structures(THE TYPE OF SPECIFIC THING).

4- to use any thing related to forms we must import formModule

5- commonly when we submit the form the page has been reloaded  by default,
but if we have been imports formsModule the page doesnt reloaded or send any data,
to use formsModule and reload the page we must give the form <<ngNoForm>> 
<form #form ngNoForm>
........
</form>

6- if we <input #input name="firstName" type="text" />
then we select the ele as JS 

7- if we use:
<form #studentsForm > 
</form>
then we select the form as JS 

8- to select any input as a angular and then it have angular methods such as dirty , touched,
errors,valid,invalid,.....

9- to select any input as a angular we must use ngModel
<input ngModel type="email" name="email" #email=ngModel />

10- to select any form as a angular we must use ngForm
<form ngForm #form=ngForm >
</form>

11- Form States (if we select it by angular):
Angular provides some form Status such as : 
- valid: The input or form is valid
- invalid: The input or form is invalid
- touched: The user has interacted (click) with the input and left it
- untouched: The user has not blurred the input
- dirty: The user has changed its value(type something and remove it)
- pristine: The value has not been changed

12- filter(): Create a new array contain elements that match a condition
find(): Returns the first matching element
map(): Creates a new array by transforming elements
some(): Checks whether at least one element matches a condition (true or false)

13- [ngModelOptions] have some things such as updateOn ,standalone
updateOn take blur,touched,method,....

14- @if (students().length === 0) {
  <p>There are no students.</p>
}

15- pattern we use it in input and on it we type the regex from regex101.com 

16- localStorage:
localStorage.setItem()
localStorage.getItem()
localStorage.removeItem()
localStorage.clear()

17- to use sweetAlert we must install and import it from npm








*/
