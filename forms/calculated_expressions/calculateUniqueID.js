// Variable initialization for the script.
var currentNumberOfFeatures = 0; // Create a counter for features starting at 0.
var featureIdFieldName = "culvert_id"; // Define the name of the feature ID field.
var prefix = "EDR-CUL-"; // Define the prefix for the feature ID.


// Check if the feature already contains a 'Facility ID' if it does, keep that value and do nothing.
if(!IsEmpty($feature[featureIdFieldName])) {
  return $feature[featureIdFieldName]
  }

// Otherwise, the field is blank and the ID creation logic should run. 
else {
  var fullFeatureSet = FeatureSetById($map, "1a284b093c4-layer-17");  // Grab the full featureset as a variable. THIS WILL NEED TO BE UPDATED WITH THE CORRECT LAYER ID.
  Console("featureset Type: " + Count(fullFeatureSet)) //  Print it to the console to confirm object type.

  Console("currentNumberOfFeatures: " + currentNumberOfFeatures)

  var CompanyFeatures = Filter(fullFeatureSet, featureIdFieldName + " LIKE '" + prefix + "%'") // Filter for EDR ID signature.
  Console("Filtered Outfalls: " + Count(CompanyFeatures))
  
  currentNumberOfFeatures = Count(CompanyFeatures) // Get the number of current features.

  // Generate the new ID with the count of existing ID's incremented by 1.
  var nextFeatureID = Number(currentNumberOfFeatures) + 1
  var newID = prefix + Text(nextFeatureID, "0000")
  Console(newID) // Print the new ID to the console.
  return newID
}