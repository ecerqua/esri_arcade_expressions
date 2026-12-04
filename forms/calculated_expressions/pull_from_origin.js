/*
This Arcade expression retrieves attribute data from a related origin feature layers using a relationship class. 
Some names and field names will need to be swapped out for your own feature layers and field names.
Those are called out in the comments below.
*/

var origin_fc = FeatureSetByRelationshipName($feature, "Culverts"); // Swap "Culverts" with the name of your origin feature layer.

var id = $feature.guid; // Swap "guid" with the name of the field in your foriegn feature layer that contains unique identifiers.

var match = First(Filter(origin_fc, "globalid = @id")); // Double check that these field names are correct. 

return match.culvert_id // return the desired field. Format: (match.YOUR_FIELD_NAME) 