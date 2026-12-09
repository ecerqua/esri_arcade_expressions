/*
 * This script updates origin records attributes based on the attributes of the current foriegn record. 
 * Various lines of code will need to be updated to reflect the current feature's attributes.
 */

var inspection_status = $feature.SOURCE_FIELD_NAME; // Replace with the actual source field name
var foreign_key = $feature.FOREIGN_KEY_FIELD_NAME;

if(IsEmpty(foreign_key)) {
    return inspection_status
}

else return {
    "edit": [{
        "className": "ORIGIN_TABLE_NAME", // Replace with the actual origin table name
        "updates": [{
            "globalID": foreign_key,
            "attributes": {
                "ORIGIN_FIELD_NAME": inspection_status // Replace with the actual source field name
            }
        }]
    }]
}