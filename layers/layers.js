var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_KGPBUILDINGSHAPEFILE_1 = new ol.format.GeoJSON();
var features_KGPBUILDINGSHAPEFILE_1 = format_KGPBUILDINGSHAPEFILE_1.readFeatures(json_KGPBUILDINGSHAPEFILE_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KGPBUILDINGSHAPEFILE_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KGPBUILDINGSHAPEFILE_1.addFeatures(features_KGPBUILDINGSHAPEFILE_1);
var lyr_KGPBUILDINGSHAPEFILE_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KGPBUILDINGSHAPEFILE_1, 
                style: style_KGPBUILDINGSHAPEFILE_1,
                popuplayertitle: 'KGP BUILDING SHAPE FILE',
                interactive: true,
                title: '<img src="styles/legend/KGPBUILDINGSHAPEFILE_1.png" /> KGP BUILDING SHAPE FILE'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_KGPBUILDINGSHAPEFILE_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_KGPBUILDINGSHAPEFILE_1];
lyr_KGPBUILDINGSHAPEFILE_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_KGPBUILDINGSHAPEFILE_1.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_KGPBUILDINGSHAPEFILE_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_KGPBUILDINGSHAPEFILE_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});