# Forms Directory Documentation

Below is documentation describing the contents of the 'forms' directory.

## Calculated Expressions (calculated_expressions)

### Overview
This directory contains expressions that can be used as calculated expressions within a web map form. The form determines how users interact with the layer during edit sessions and these calculated expressions will determine the final value for specific attributes. This is useful to streamline field work data collection and desktop editing for fields that have a desired value that is programmable. 

### File descriptions

#### Calculate Created Date ([calculateCreatedDate.js](https://github.com/ecerqua/esri_arcade_expressions/blob/main/forms/calculated_expressions/calculateCreatedDate.js))
    This expression returns the date that a new feature is created. Esri provides editor tracking which handles a similar feature but this data can often be lost during edit/append/ETL processes. For example when appending data between layers that BOTH have editor tracking, the transfer will be considered the new 'created_date' of the features being appended. This expression used in a form acts as insurance that the created date will be preserved as the data is moved and copied. 

    This expression is designed to ignore edites to any feature that already contains a created date. 

#### Calculate Unique ID ([calculateUniqueID.js](https://github.com/ecerqua/esri_arcade_expressions/blob/main/forms/calculated_expressions/calculateUniqueID.js))
    Calculates the next incremented ID for a newly added feature, adds a prefix to that feature and returns the fully formed new unique ID to the attribute. 

    It is worth noting that this script has some additional logic to ignore features that are not part of the naming scheme defined in the tool. This is useful when adding features to an existing dataset and wanting to be able to easily identify features added after this form was implemented. 

#### Latitude from Point ([latitudeFromPoint.js](https://github.com/ecerqua/esri_arcade_expressions/blob/main/forms/calculated_expressions/latitudeFromPoint.js))
    Extracts the current latitude from a point feature (Web Mercator) and returns the latitude in decimal degrees (WGS84)

#### Longitude from Point ([longitudeFromPoint.js](https://github.com/ecerqua/esri_arcade_expressions/blob/main/forms/calculated_expressions/longitudeFromPoint.js))
    Extracts the current longitude from a point feature (Web Mercator) and returns the longitude in decimal degrees (WGS84)

#### Pull from Origin Feature ([pullFromOrigin](https://github.com/ecerqua/esri_arcade_expressions/blob/main/forms/calculated_expressions/pullFromOrigin.js))
    Expression specific to related records. When entering data into the destination table, pulls relevant attributes from the origin and populates them into the destination table. Useful for stable asset variables that should still be included in inspection records. 

#### Starting Latitude from Line ([startingLatitudeFromLine.js](https://github.com/ecerqua/esri_arcade_expressions/blob/main/forms/calculated_expressions/startLatitudeFromLine.js))
    Expression pulls the starting latitude from the first pair of coordinates in a polyline path array. Assumes a Web Mercator -> WGS84 conversion. Includes a comment on line 10 describing the change required to get the ending latitude.

#### Starting Longitude from Line ([startLongitudeFromLine.js](https://github.com/ecerqua/esri_arcade_expressions/blob/main/forms/calculated_expressions/startLongitudeFromLine.js))
    Expression pulls the starting longitude from the first pair of coordinates in a polyline path array. Assumes a Web Mercator -> WGS84 conversion. Includes a comment on line 10 describing the change required to get the ending longitude.