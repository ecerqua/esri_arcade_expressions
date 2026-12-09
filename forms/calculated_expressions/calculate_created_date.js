/*
Returns the current data ONLY if the field is blank prior to opening the form. 
This is useful because it avoids being overwritten the way that ESRI editor tracking
fields are overwritten during certain processes like append and publish
*/

var field = $feature.YOUR_FIELD_NAME; // Replace YOUR_FIELD_NAME with the actual field name
if (IsEmpty(field)) {return DateOnly()} // Return the current date if the field is empty. If the field is 'date' type, use Date(Timestamp())
else {return field}; // Return the existing field value if it is not empty