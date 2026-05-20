var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_PTNSurabaya_1 = new ol.format.GeoJSON();
var features_PTNSurabaya_1 = format_PTNSurabaya_1.readFeatures(json_PTNSurabaya_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTNSurabaya_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNSurabaya_1.addFeatures(features_PTNSurabaya_1);
var lyr_PTNSurabaya_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNSurabaya_1, 
                style: style_PTNSurabaya_1,
                popuplayertitle: 'PTN Surabaya',
                interactive: true,
    title: 'PTN Surabaya<br />\
    <img src="styles/legend/PTNSurabaya_1_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNSurabaya_1_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNSurabaya_1_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNSurabaya_1_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNSurabaya_1_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNSurabaya_1_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNSurabaya_1_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNSurabaya_1_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNSurabaya_1_8.png" /> UPNV Jatim<br />' });
var format_AksesibilitasPTNSurabaya_2 = new ol.format.GeoJSON();
var features_AksesibilitasPTNSurabaya_2 = format_AksesibilitasPTNSurabaya_2.readFeatures(json_AksesibilitasPTNSurabaya_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AksesibilitasPTNSurabaya_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AksesibilitasPTNSurabaya_2.addFeatures(features_AksesibilitasPTNSurabaya_2);
var lyr_AksesibilitasPTNSurabaya_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AksesibilitasPTNSurabaya_2, 
                style: style_AksesibilitasPTNSurabaya_2,
                popuplayertitle: 'Aksesibilitas PTN Surabaya',
                interactive: true,
    title: 'Aksesibilitas PTN Surabaya<br />\
    <img src="styles/legend/AksesibilitasPTNSurabaya_2_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/AksesibilitasPTNSurabaya_2_1.png" /> 2,4km (30 menit)<br />' });

lyr_ESRISatellite_0.setVisible(true);lyr_PTNSurabaya_1.setVisible(true);lyr_AksesibilitasPTNSurabaya_2.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_PTNSurabaya_1,lyr_AksesibilitasPTNSurabaya_2];
lyr_PTNSurabaya_1.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Foto': 'Foto', 'Deskripsi Univ_QS WUR': 'Deskripsi Univ_QS WUR', 'Deskripsi Univ_Didirikan': 'Deskripsi Univ_Didirikan', 'Deskripsi Univ_Fakultas': 'Deskripsi Univ_Fakultas', });
lyr_AksesibilitasPTNSurabaya_2.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNSurabaya_1.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Foto': 'ExternalResource', 'Deskripsi Univ_QS WUR': 'TextEdit', 'Deskripsi Univ_Didirikan': 'Range', 'Deskripsi Univ_Fakultas': 'TextEdit', });
lyr_AksesibilitasPTNSurabaya_2.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNSurabaya_1.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'inline label - always visible', 'Kampus': 'inline label - always visible', 'Foto': 'no label', 'Deskripsi Univ_QS WUR': 'no label', 'Deskripsi Univ_Didirikan': 'no label', 'Deskripsi Univ_Fakultas': 'no label', });
lyr_AksesibilitasPTNSurabaya_2.set('fieldLabels', {'fid': 'hidden field', 'Access': 'inline label - always visible', });
lyr_AksesibilitasPTNSurabaya_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});