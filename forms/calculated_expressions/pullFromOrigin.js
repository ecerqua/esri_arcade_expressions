/*
This Arcade expression retrieves attribute data from a related origin feature layers using a relationship class. 
Some names and field names will need to be swapped out for your own feature layers and field names.
Those are called out in the comments below.
*/

var origin_fc = FeatureSetByRelationshipName($feature, "Stormwater_Culvert")// Replace "Stormwater_Culvert" with the name of origin feature.

var match = First(origin_fc)// This will return the first related feature from the origin feature class.

return match.culvert_id// Replace "culvert_id" with the name of the field you want to pull from the origin feature class.