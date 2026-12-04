var inspection_status = $feature.InspectionStatus;
var foreign_key = $feature.GUID;

if(IsEmpty(foreign_key)) {
    return inspection_status
}

else return {
    "edit": [{
        "className": "GIS_OWNER.Brewster_SW_Interconnection",
        "updates": [{
            "globalID": foreign_key,
            "attributes": {
                "InspectionStatus": inspection_status
            }
        }]
    }]
}