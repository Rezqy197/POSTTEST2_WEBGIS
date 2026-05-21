var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_kecamatan_genteng_ar_1 = new ol.format.GeoJSON();
var features_kecamatan_genteng_ar_1 = format_kecamatan_genteng_ar_1.readFeatures(json_kecamatan_genteng_ar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kecamatan_genteng_ar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kecamatan_genteng_ar_1.addFeatures(features_kecamatan_genteng_ar_1);
var lyr_kecamatan_genteng_ar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kecamatan_genteng_ar_1, 
                style: style_kecamatan_genteng_ar_1,
                popuplayertitle: 'kecamatan_genteng_ar',
                interactive: true,
                title: '<img src="styles/legend/kecamatan_genteng_ar_1.png" /> kecamatan_genteng_ar'
            });
var format_Buffered_400_2 = new ol.format.GeoJSON();
var features_Buffered_400_2 = format_Buffered_400_2.readFeatures(json_Buffered_400_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buffered_400_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buffered_400_2.addFeatures(features_Buffered_400_2);
var lyr_Buffered_400_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buffered_400_2, 
                style: style_Buffered_400_2,
                popuplayertitle: 'Buffered_400',
                interactive: true,
                title: '<img src="styles/legend/Buffered_400_2.png" /> Buffered_400'
            });
var format_Dissolve_400_3 = new ol.format.GeoJSON();
var features_Dissolve_400_3 = format_Dissolve_400_3.readFeatures(json_Dissolve_400_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dissolve_400_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dissolve_400_3.addFeatures(features_Dissolve_400_3);
var lyr_Dissolve_400_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dissolve_400_3, 
                style: style_Dissolve_400_3,
                popuplayertitle: 'Dissolve_400',
                interactive: true,
                title: '<img src="styles/legend/Dissolve_400_3.png" /> Dissolve_400'
            });
var format_Intersection_400_4 = new ol.format.GeoJSON();
var features_Intersection_400_4 = format_Intersection_400_4.readFeatures(json_Intersection_400_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Intersection_400_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Intersection_400_4.addFeatures(features_Intersection_400_4);
var lyr_Intersection_400_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Intersection_400_4, 
                style: style_Intersection_400_4,
                popuplayertitle: 'Intersection_400',
                interactive: true,
                title: '<img src="styles/legend/Intersection_400_4.png" /> Intersection_400'
            });
var format_halte_pt_5 = new ol.format.GeoJSON();
var features_halte_pt_5 = format_halte_pt_5.readFeatures(json_halte_pt_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_halte_pt_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_halte_pt_5.addFeatures(features_halte_pt_5);
var lyr_halte_pt_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_halte_pt_5, 
                style: style_halte_pt_5,
                popuplayertitle: 'halte_pt',
                interactive: true,
                title: '<img src="styles/legend/halte_pt_5.png" /> halte_pt'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_kecamatan_genteng_ar_1.setVisible(true);lyr_Buffered_400_2.setVisible(true);lyr_Dissolve_400_3.setVisible(true);lyr_Intersection_400_4.setVisible(true);lyr_halte_pt_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_kecamatan_genteng_ar_1,lyr_Buffered_400_2,lyr_Dissolve_400_3,lyr_Intersection_400_4,lyr_halte_pt_5];
lyr_kecamatan_genteng_ar_1.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Luas_Total': 'Luas_Total', 'Luas_jangk': 'Luas_jangk', 'Persen_jan': 'Persen_jan', 'Persen_tdk': 'Persen_tdk', });
lyr_Buffered_400_2.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', });
lyr_Dissolve_400_3.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'Luas_Jangkau': 'Luas_Jangkau', });
lyr_Intersection_400_4.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'Luas_Jangkau': 'Luas_Jangkau', });
lyr_halte_pt_5.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'Informasi Halte__RUTE': 'Informasi Halte__RUTE', 'Informasi Halte__Destinasi': 'Informasi Halte__Destinasi', });
lyr_kecamatan_genteng_ar_1.set('fieldImages', {'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'Luas_Total': '', 'Luas_jangk': '', 'Persen_jan': '', 'Persen_tdk': '', });
lyr_Buffered_400_2.set('fieldImages', {'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', });
lyr_Dissolve_400_3.set('fieldImages', {'fid': '', 'full_id': '', 'Kecamatan': '', 'Kelurahan': '', 'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', 'Luas_Jangkau': '', });
lyr_Intersection_400_4.set('fieldImages', {'fid': '', 'full_id': '', 'Kecamatan': '', 'Kelurahan': '', 'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', 'Luas_Jangkau': '', });
lyr_halte_pt_5.set('fieldImages', {'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', 'Informasi Halte__RUTE': 'TextEdit', 'Informasi Halte__Destinasi': 'TextEdit', });
lyr_kecamatan_genteng_ar_1.set('fieldLabels', {'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Luas_Total': 'no label', 'Luas_jangk': 'no label', 'Persen_jan': 'no label', 'Persen_tdk': 'no label', });
lyr_Buffered_400_2.set('fieldLabels', {'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', });
lyr_Dissolve_400_3.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', 'Luas_Jangkau': 'no label', });
lyr_Intersection_400_4.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', 'Luas_Jangkau': 'no label', });
lyr_halte_pt_5.set('fieldLabels', {'Nama_Halte': 'inline label - visible with data', 'Keterangan': 'inline label - visible with data', 'Sumber': 'inline label - visible with data', 'Informasi Halte__RUTE': 'inline label - visible with data', 'Informasi Halte__Destinasi': 'inline label - visible with data', });
lyr_halte_pt_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});