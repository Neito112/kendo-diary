import json
C=json.load(open('chat-lieu.json')); B='/home/claude/kendo-diary/vat-pham/'
C['o_chat_lieu'].update(chi_da='da_trang',chi_trang='da_trang'); del_=C.pop('mon')
V_=C['chat_lieu']; V_.update(da_nhat=dict(c='da_trang',n='da_trang',r='da_trang',t=[.036,.044,.082]),day_den=dict(c='day',n='day',r='day',t=[.25,.25,.28]),kim_trang=dict(t=[.55,.53,.47],h=.7),kim_do=dict(t=[.42,.014,.012],h=.6)); [V_[m].update(h=.36) for m in('mune_kumo','mune_trang','mune_do')]; C['o_chat_lieu'].update({x:x for x in('da_nhat','day_den','kim_trang','kim_do')})
json.dump(C,open(B+'chat-lieu.json','w'),ensure_ascii=False,separators=(',',':'))
N={'luat':'Bảng quy cách shinai và bogu của FIK, bản 2023-07-26, đăng ở kendo.or.jp','dang':'So sánh dáng shinai của bushizo.com và shikibu-tachibana.jp','men':'Hướng dẫn chọn men của bushizo.com','quan':'Cấu tạo thường thấy của đồ kendo, chưa đối chiếu từng chi tiết với một món thật'}
L='Luật thi đấu cho người lớn, đánh một kiếm: dài không quá 120 cm; nặng từ 510 g với nam và 440 g với nữ, không tính tsuba.'
I=[]
def m(id,loai,ten,nhat,tt,nguon,ghi=None,**k):
    d=dict(id=id,loai=loai,ten=ten,ten_nhat=nhat,thong_tin=tt,nguon=[N[x] for x in nguon],luoi=del_[id][0],thay_chat_lieu=del_[id][1],anh=f'anh/{id}.webp',chi_so=None,mo_khoa=None,anh_that=None,ghi_chu=ghi); d.update(k); I.append(d)
cs=lambda a,b,c,d:dict(toc=a,chinh_xac=b,he_so_thoi_gian=c,he_so_cua_so=d)
m('shinai_thuong','shinai','Tre thường','普通型',['Dáng phổ biến nhất, độ dày thon đều từ chuôi ra mũi, trọng tâm ở giữa nên dễ dùng và bền.',L],['dang','luat'],chi_so=cs(5,5,1.0,1.0),mo_khoa=dict(kieu='san'))
m('shinai_dobari','shinai','Dobari','胴張型',['Thân phình ngay trên tsuba, phần mũi thon. Trọng tâm dồn về tay nên vung thấy nhẹ, đổi lại mũi mảnh và kém bền hơn.',L],['dang','luat'],chi_so=cs(4,8,1.15,1.30),mo_khoa=dict(kieu='hang',hang=6))
m('shinai_koto','shinai','Koto','古刀型',['Độ dày gần như đều suốt thân, trọng tâm nghiêng về mũi. Cầm thấy nặng, hợp đòn dứt khoát một nhát.',L],['dang','luat'],chi_so=cs(4,6,1.10,1.15),mo_khoa=dict(kieu='hang',hang=5))
m('shinai_hun_khoi','shinai','Tre hun khói','燻竹',['Tre được hun khói trước khi ghép để bền hơn, có màu nâu và mùi riêng.',L],['dang','luat'],chi_so=cs(6,6,.95,1.10),mo_khoa=dict(kieu='huy_hieu',huy_hieu='sword1'))
m('shinai_carbon','shinai','Sợi carbon','カーボン',['Bốn nan bằng sợi carbon, không tách sợi như tre nên dùng được lâu. Tiếng và cảm giác đánh yếu hơn tre.',L],['dang','luat'],chi_so=cs(8,4,.85,.80),mo_khoa=dict(kieu='hang',hang=4))
m('men_6mm','men','Men chần 6 mm, nan duralumin','面',['Đường chần thưa nên vải phồng và êm, hút lực tốt. Nan duralumin nhẹ.','Có 14 nan. Mắt nhìn qua khe rộng nhất, gọi là monomi, giữa nan thứ 6 và thứ 7.','Diềm vải hai bên phải đủ dài để che khớp vai.'],['men','luat'],anh_that=dict(tep='anh-that/men.webp',tac_gia='Pacifier',giay_phep='CC BY-SA 3.0',nguon='Wikimedia Commons, Men (kendo).jpg'))
m('men_4mm','men','Men chần 4 mm, nan titan','面',['Đường chần dày nên diềm mỏng và cứng hơn, giữ dáng tốt. Nan titan nhẹ, cứng hơn duralumin và đắt hơn.'],['men'],'Dùng chung khuôn với men 6 mm; khác vải chần, nan và lòng men.')
m('do_kuro','do','Dou sơn đen, mune kumo','黒胴',['Dou che bụng và hai bên sườn; phần cứng phía dưới gọi là dodai, tấm thêu phía trên gọi là mune.','Sơn đen bóng là màu quen thuộc nhất. Mune thêu hoa văn mây chỉ chàm.'],['quan'])
m('do_ishime','do','Dou sơn đá mờ','石目胴',['Lớp sơn sần như mặt đá nên ít lộ vết xước hơn sơn bóng. Mune thêu chỉ trắng.'],['quan'],'Dùng chung khuôn dou, khác lớp sơn và chỉ thêu.')
m('do_tamenuri','do','Dou sơn tamenuri','溜塗胴',['Sơn trong phủ trên nền đỏ, nhìn nghiêng thấy sâu và ngả nâu đỏ. Mune thêu chỉ đỏ.'],['quan'],'Dùng chung khuôn dou, khác lớp sơn và chỉ thêu.')
m('kote_cham','kote','Kote da chàm','小手',['Găng che bàn tay, cổ tay và cẳng tay. Theo quy cách thi đấu, ống phải che ít nhất nửa cẳng tay.','Lòng bàn tay bằng da mỏng để cảm được chuôi.'],['luat','quan'])
m('kote_khoi','kote','Kote da hun khói','燻革小手',['Phần bàn tay bằng da hươu hun khói màu nâu vàng, mềm và thoát mồ hôi. Ống tay vẫn là vải chàm chần.'],['quan'],'Dùng chung khuôn với kote chàm, khác da.')
m('tare_6mm','tare','Tare chần 6 mm','垂',['Tấm che hông và đùi trên: ba vạt lớn phía ngoài, hai vạt nhỏ phía trong. Vạt lớn ở giữa mang zekken.'],['quan'])
m('tare_4mm','tare','Tare chần 4 mm','垂',['Chần dày nên vạt mỏng và cứng hơn, đi cùng men chần 4 mm.'],['men','quan'],'Dùng chung khuôn với tare 6 mm, khác vải chần.')
m('keikogi_sashiko','keikogi','Áo sashiko chàm','刺子稽古着',['Thân trên dệt sashiko dày để đỡ đòn và thấm mồ hôi, thân dưới dệt ô thoi mỏng hơn.','Vạt trái đè lên vạt phải. Tay áo phải che khuỷu.'],['luat','quan'])
m('keikogi_trang','keikogi','Áo sashiko trắng','白稽古着',['Cùng kiểu dệt sashiko, vải mộc không nhuộm chàm nên không phai màu ra tay.'],['quan'],'Dùng chung khuôn áo, khác sợi và cách dệt nhìn thấy.')
m('keikogi_don','keikogi','Áo một lớp','一重稽古着',['Vải một lớp mỏng và mát, hợp tập mùa nóng, đỡ đòn kém hơn áo dày.'],['quan'],'Dùng chung khuôn áo, khác vải.')
for id,t,j,x in(('hakama_cham','Hakama chàm','紺袴','Vải nhuộm chàm, màu thường thấy nhất.'),('hakama_den','Hakama đen','黒袴','Vải đen, giữ màu khi giặt.'),('hakama_trang','Hakama trắng','白袴','Vải trắng, thường mặc cùng áo trắng.')):
    m(id,'hakama',t,j,[x,'Phía trước có năm nếp gấp, phía sau có tấm cứng koshi-ita tựa vào lưng.'],['quan'],None if id=='hakama_cham' else 'Dùng chung khuôn hakama, khác vải.')
for id,t,x in(('khan_song','Khăn sóng seigaiha','Vải bông in hoa văn sóng xanh.'),('khan_do','Khăn sóng đỏ','Vải bông in hoa văn sóng đỏ.'),('khan_tron','Khăn trắng trơn','Vải bông trắng không in.')):
    m(id,'tenugui',t,'手拭い',[x,'Tenugui quấn trên đầu trước khi đội men để thấm mồ hôi và lót cho êm.'],['quan'],None if id=='khan_song' else 'Dùng chung cách quấn, khác hoa văn.')
m('zekken_ten','zekken','Zekken tên bạn','垂ネーム',['Túi tên bọc vạt giữa của tare, ghi nơi tập ở trên và họ tên ở dưới.'],['quan'],'Chữ hiện là mẫu, thay được theo tên người chơi.')
P=lambda t,a,n:dict(tep='anh-that/'+t,tac_gia=a,giay_phep='CC BY-SA 3.0',nguon='Wikimedia Commons, '+n)
AT=dict(shinai_dobari=P('shinai.webp','Pacifier','Shinai.jpg'))
AT.update(do_kuro=P('do.webp','Pacifier','Do kendo.jpg'),tare_6mm=P('tare.webp','Pacifier','Tare.jpg'),kote_cham=dict(P('kote.webp','Eistreter','Kote comparison.jpg'),giay_phep='CC0'))
for d in I: d['anh_that']=AT.get(d['id'],d['anh_that'])
macdinh=['shinai_thuong','men_6mm','do_kuro','kote_cham','tare_6mm','zekken_ten','keikogi_sashiko','hakama_cham','khan_song']
for d in I:
    if d['id'] in macdinh: d['mo_khoa']=dict(kieu='san')
json.dump(dict(phien_ban=1,mac_dinh=macdinh,chi_so_chi_ap_dung_cho='shinai',mon=I),open(B+'du-lieu.json','w'),ensure_ascii=False,indent=1); print(len(I))
