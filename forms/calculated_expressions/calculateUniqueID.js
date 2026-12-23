// Check if the feature already contains a 'Facility ID' if it does, keep that value and do nothing.
if(!IsEmpty($feature.facilityid)) {
  return $feature.facilityid
  }

// Otherwise, the field is blank and the ID creation logic should run. 
else
  // Grab the full featureset as a variable.
  var fullOutfallSet = $featureset;
  Console(fullOutfallSet) //  Print it to the console to confirm object type. 

  // Create a blank list to hold the pre-existing ID's. 
  var listOfCurrentIDs = [];
  Console(listOfCurrentIDs) // Print the list to the console. 

  for(var outfall in fullOutfallSet) { // Iterate over all features in the array of features. 
    var currentID = outfall.facilityid // Isolate the current facility ID as a variable. 
    if(Left(currentID, 3) == "EDR") { // Filter for ID's that begin with 'EDR' and add those to the list.
      Push(listOfCurrentIDs, currentID)
    }
  }
  Console(listOfCurrentIDs) // Print the list to the console.
  
  var highestSerial = 0
  for(var ID in listOfCurrentIDs) {
    var serialNumber = Right(ID, 4) // Extract the last 4 characters of the ID as the serial number.
    if(Number(serialNumber) > highestSerial) {
      highestSerial = Number(serialNumber)
    }
  }
  Console(highestSerial) // Print the highest serial number to the console.

  // Generate the new ID with the highest serial number incremented by 1.
  var newID = "EDR-OF" + Text(highestSerial + 1, "0000")
  Console(newID) // Print the new ID to the console.
  return newID

