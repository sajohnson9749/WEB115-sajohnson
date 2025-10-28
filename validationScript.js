// JavaScript code for form validation
// Prevent form from submitting

  myForm.onsubmit = GetInput;

      // Retrieve the input field value
      function GetInput(e) {
        var form = document.getElementById("myForm");
        inputs = document.getElementById("inputField").value;

      // Regular expression pattern for alphanumeric input
      // Check if the input value matches the pattern
        var tests = /^[a-zA-Z0-9]*$/.test(inputs.value)
        
        if (tests == False) {
        // Valid input: display confirmation and submit the form
          form.setCustomValidity("Error, invalid input.");
          return false;
        }
        // Invalid input: display error message
        else { 
          form.setCustomValidity("Form has been submitted")
          return true;
        }
          
      }