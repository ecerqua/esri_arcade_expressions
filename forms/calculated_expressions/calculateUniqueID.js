// Check if the feature already contains a 'Facility ID' if it does, keep that value and do nothing.
if(!IsEmpty($feature.facilityid)) {
  return $feature.facilityid
  }

// Otherwise, the field is blank and the ID creation logic should run. 
else
  // Grab the full featureset as a variable.
  var fullOutfallSet = FeatureSetById($map, "1a284b093c5-layer-21");
  Console(fullOutfallSet) //  Print it to the console to confirm object type.

  // Create a blank list to hold the pre-existing ID's. 
  var listOfCurrentIDs = [];
  Console(listOfCurrentIDs) // Print the list to the console. 

  for(var outfall in Filter(fullOutfallSet, "facilityid LIKE 'EDR-OF-%'")) { // Filter for EDR ID signature and iterate over the remainder. 
    var currentID = outfall.facilityid // Isolate the current facility ID as a variable. 
    Push(listOfCurrentIDs, currentID) // Add the current ID to the list of existing IDs.
    }
  Console(listOfCurrentIDs) // Print the list to the console.
  
var currentNumberofFeatures = Count(listOfCurrentIDs) // Get the number of current features.

  // Generate the new ID with the count of existing ID's incremented by 1.
  var newID = "EDR-OF-" + Text(currentNumberofFeatures + 1, "0000")
  Console(newID) // Print the new ID to the console.
  return newID

