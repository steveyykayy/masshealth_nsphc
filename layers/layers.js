var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Percent_MassHealth_1 = new ol.format.GeoJSON();
var features_Percent_MassHealth_1 = format_Percent_MassHealth_1.readFeatures(json_Percent_MassHealth_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Percent_MassHealth_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Percent_MassHealth_1.addFeatures(features_Percent_MassHealth_1);
var lyr_Percent_MassHealth_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Percent_MassHealth_1, 
                style: style_Percent_MassHealth_1,
                popuplayertitle: 'Percent_MassHealth',
                interactive: true,
    title: 'Percent_MassHealth<br />\
    <img src="styles/legend/Percent_MassHealth_1_0.png" /> 0 - 8.6<br />\
    <img src="styles/legend/Percent_MassHealth_1_1.png" /> 8.6 - 20.2<br />\
    <img src="styles/legend/Percent_MassHealth_1_2.png" /> 20.2 - 35.1<br />\
    <img src="styles/legend/Percent_MassHealth_1_3.png" /> 35.1 - 53<br />\
    <img src="styles/legend/Percent_MassHealth_1_4.png" /> 53 - 76.9<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Percent_MassHealth_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Percent_MassHealth_1];
lyr_Percent_MassHealth_1.set('fieldAliases', {'GEOID20': 'GEOID20', '%MAHEALTH': '%MAHEALTH', '#MAHEALTH': '#MAHEALTH', 'MassHealth_Final_CSV_GEO_ID': 'MassHealth_Final_CSV_GEO_ID', 'MassHealth_Final_CSV_Estimate MassHealth Total': 'MassHealth_Final_CSV_Estimate MassHealth Total', 'MassHealth_Final_CSV_Total Percentage on MassHealth': 'MassHealth_Final_CSV_Total Percentage on MassHealth', });
lyr_Percent_MassHealth_1.set('fieldImages', {'GEOID20': 'TextEdit', '%MAHEALTH': 'TextEdit', '#MAHEALTH': 'TextEdit', 'MassHealth_Final_CSV_GEO_ID': 'TextEdit', 'MassHealth_Final_CSV_Estimate MassHealth Total': 'TextEdit', 'MassHealth_Final_CSV_Total Percentage on MassHealth': 'TextEdit', });
lyr_Percent_MassHealth_1.set('fieldLabels', {'GEOID20': 'inline label - visible with data', '%MAHEALTH': 'inline label - visible with data', '#MAHEALTH': 'inline label - visible with data', 'MassHealth_Final_CSV_GEO_ID': 'no label', 'MassHealth_Final_CSV_Estimate MassHealth Total': 'no label', 'MassHealth_Final_CSV_Total Percentage on MassHealth': 'no label', });
lyr_Percent_MassHealth_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});