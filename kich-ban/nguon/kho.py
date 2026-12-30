# -*- coding: utf-8 -*-
# Kho kịch bản sảnh. Sửa ở đây rồi chạy tao.py để sinh kho-kich-ban.md, kich-ban.json và code/LobbyScenes.cpp
VAI={'ban':'Nhân vật của bạn','thay':'Thầy: không bao giờ cười, luôn đứng ngay sau lưng','hanh':'Chị Hạnh: 3 Dan, bình thản tới đáng sợ','bao':'Bảo: 8 Kyu, tự tin gấp mười trình độ','tu':'Chú Tư: tập kendo năm 55 tuổi, đi đâu cũng có bình trà','khoa':'Khoa: mê đồ, biết giá mọi món, ít khi thấy đánh','vy':'Vy: vào sân là hổ, ra khỏi sân là vấp'}
# (mã, tên, nhóm, vai, chỗ, điều kiện, độ hiếm, nghỉ phút, giây, nhịp, các kết, mặt và người, đạo cụ, tiếng, khi bạn bấm phím)
# điều kiện: dung=giây đứng yên, xong=thua|thang, thua=, thang= (số trận liên tiếp), gio=(từ,đến), vang=ngày, moi=1 đồ mới, len=1 vừa lên cấp, can=cờ phải có, tha=cờ bật lên sau cảnh, dem=số lần đã vào sảnh
K=[]
def k(*a,**dk): K.append((a,dk))
# ------------------------------------------------ MỘT MÌNH
k('ngui-kote','Ngửi kote','mot',['ban'],'đứng giữa sảnh','thuong',25,9,
 ['Tháo một chiếc kote, nhìn vào trong như nhìn xuống giếng.','Đưa lên mũi, hít một hơi ngắn. Đứng hình.','Liếc trái, liếc phải, không ai thấy.','Đưa lên hít lại, lần này dài hơn, mắt nhắm.'],
 ['Gật gù như thử rượu vang, đeo lại.','Chìa sang cho người đứng cạnh. Người đó nghiêng ra xa dần, mặt không đổi.','Cất kote vào túi, buộc nút, buộc thêm nút nữa.'],
 'sốc, ghê, rồi mãn nguyện; lưng ngửa ra','kote rời','hít mũi, im bặt','Giấu kote ra sau lưng, đứng nghiêm.',dung=12,tha='mui')
k('dem-gian','Đếm suburi','mot',['ban'],'góc tập','thuong',30,14,
 ['Đứng chudan, chém: "Một." Chém: "Hai."','Liếc trái, liếc phải.','Chém: "Chín mươi chín." Chém: "Một trăm!"','Hạ kiếm, thở phào như vừa xong thật.'],
 ['Chị Hạnh đã đứng sau lưng từ lúc nào: "Một."','Từ ngoài sân vọng vào: "Ai vừa đếm đó?"','Tự thấy có lỗi, làm thêm đúng một cái cho tròn.'],
 'gian, tự hào, đông cứng','shinai','gió kiếm, tiếng đếm nhỏ dần','Đang giơ thì chém luôn xuống, về chudan.',dung=15)
k('trum-muoi','Trùm muỗi','mot',['ban'],'đứng giữa sảnh','vua',45,14,
 ['Vào chudan cực kỳ nghiêm. Thanh máu trùm hiện ra: MUỖI.','Mắt dõi theo con muỗi bay qua bay lại.','Nó đậu lên sống mũi. Mắt lé vào.','Tự vả một cái. Thanh máu trùm còn nguyên.'],
 ['Chị Hạnh đi ngang, kẹp gọn con muỗi bằng hai ngón tay, đi tiếp.','Muỗi đậu lên tsuba. Đành ngồi nhìn nhau.','Hiện chữ: MUỖI THẮNG. Nhân vật cúi chào muỗi.'],
 'tập trung, mắt lé, tủi thân','shinai, con muỗi, thanh máu trùm','vo ve, nhạc trùm đứt quãng, chát','Muỗi bay mất, thanh trùm tắt theo.',dung=20)
k('khan-tuot','Tenugui tuột','mot',['ban'],'ghế dài','thuong',20,11,
 ['Quấn tenugui rất điêu luyện, động tác nào ra động tác đó.','Buông tay. Khăn tuột xuống che kín mắt.','Đứng yên, coi như cố ý.'],
 ['Quấn lại. Tuột đúng y như cũ, cùng một nhịp.','Mò mẫm bước đi, chào nhầm cái cột.','Lật khăn lên một bên như tóc mái, đi tiếp.'],
 'tự tin rồi trống rỗng','tenugui','vải sột soạt','Khăn rơi hẳn, chụp lấy, đứng nghiêm.',dung=10)
k('hakama-dam','Giẫm hakama','mot',['ban'],'lối đi','thuong',20,6,
 ['Quay người thật oai để đi.','Giẫm trúng gấu hakama của chính mình, khựng lại giữa chừng.'],
 ['Biến cú vấp thành fumikomi, hô "Men!" nhỏ xíu.','Từ từ nhấc chân ra, nhìn xuống sàn như lỗi của sàn.','Đi lùi ra khỏi khung hình.'],
 'oai, hoảng nửa giây, oai lại','không','vải căng, chân dậm','Bấm phím là bước vấp thành bước đi luôn.')
k('soi-guong','Nói chuyện với gương','mot',['ban'],'trước gương','thuong',25,12,
 ['Đứng trước gương chỉnh chudan từng chút.','Làm mặt dữ. Dữ hơn. Dữ hơn nữa.','Bất giác nháy mắt với mình.'],
 ['Thầy hiện ra trong gương, đứng phía sau, cũng đang nhìn.','Cúi chào gương. Gương chào chậm hơn một nhịp. Đứng lặng.','Thử mặt dữ lần cuối, hắt hơi.'],
 'dữ, làm duyên, muốn độn thổ','gương','không có gì, càng im càng tốt','Giả vờ lau gương.',dung=10)
k('te-chan','Tê chân','mot',['ban'],'hàng ngồi','thuong',30,13,
 ['Ngồi seiza đẹp như tượng.','Đứng dậy. Nửa thân trên đứng, nửa dưới chưa tới.','Bước một bước bằng bàn chân không phải của mình.'],
 ['Đi như robot tới cột, ôm cột, nét mặt vẫn thanh thản.','Ngồi xuống lại. "Ngồi thêm chút cho tĩnh tâm."','Bảo chạy tới chọc đúng bắp chân. Hét không ra tiếng.'],
 'thanh thản ở trên, đau khổ ở mắt','không','dây đàn căng dần','Đi được ngay, nhưng ba bước đầu cà nhắc.',dung=25)
k('ngu-mokuso','Mokuso hơi sâu','mot',['ban'],'hàng ngồi','thuong',30,14,
 ['Nhắm mắt mokuso, hơi thở đều.','Đầu gật một cái, dựng lên. Gật cái nữa.','Ngả dần sang phải tới góc không thể tin được mà chưa đổ.'],
 ['Tự giật mình, hô "Men!", mở mắt, nhìn quanh.','Tựa hẳn lên vai người bên cạnh. Người đó cũng đang ngủ.','Bật dậy ngồi thẳng, gật gù: "Ngộ ra rồi."'],
 'bình yên quá mức','không','ngáy nhẹ một tiếng','Mở mắt trong một khung hình, coi như chưa ngủ.',dung=30)
k('can-bang-kiem','Kiếm trên ngón tay','mot',['ban'],'giữa sảnh','vua',25,11,
 ['Dựng shinai trên một ngón tay, giữ thăng bằng.','Kiếm nghiêng, chạy theo. Nghiêng nữa, chạy nữa.','Ra khỏi khung hình.'],
 ['Tiếng "cộp". Quay lại, không còn kiếm, đi bộ thong thả.','Chạy ngược lại từ phía bên kia, kiếm vẫn đứng.','Thầy đưa trả cây kiếm. Hai người không nói gì.'],
 'tập trung kiểu xiếc','shinai','chân trần chạy lạch bạch','Chụp kiếm lại, vào chudan.',dung=15)
k('go-chuong','Hô thử','mot',['ban'],'giữa sảnh','thuong',25,8,
 ['Nhìn quanh, hít một hơi thật sâu.','Kiai hết cỡ. Ra tiếng vỡ giọng cao vút.'],
 ['Ho hai cái, chỉ vào cổ, như bị cảm.','Cả hàng NPC quay đầu cùng lúc, rồi cùng quay lại.','Con thạch sùng trên tường đáp lại một tiếng, hay hơn.'],
 'hùng hổ rồi sững','không','tiếng hô vỡ giọng, vọng xa','Nuốt tiếng hô vào trong.')
k('phui-san','Hạt bụi','mot',['ban'],'mép sân','thuong',20,10,
 ['Thấy một hạt bụi trên sàn gỗ vừa lau.','Cúi nhặt, không dính tay. Nhặt lần hai.','Thổi. Hạt bụi bay một vòng, đáp đúng chỗ cũ.'],
 ['Lấy chân che hạt bụi, đứng nghiêm.','Lấy giẻ lau nguyên cả sân vì một hạt.','Cúi chào hạt bụi, nhường.'],
 'kỹ tính, bực, chịu thua','giẻ lau','một tiếng thổi','Hạt bụi còn đó cho lần sau.')
k('dem-tien-shinai','Kiểm tra tre','mot',['ban'],'giá kiếm','thuong',25,11,
 ['Ngắm dọc thân shinai một mắt như thợ súng.','Vuốt tìm dằm. Gật đầu. Không có dằm.','Khựng. Từ từ giơ ngón tay lên nhìn.'],
 ['Rút dằm ra: bé tới mức phải ngửi mới thấy. Mặt như trúng tên.','Xin băng cá nhân, quấn hết nửa bàn tay.','Đưa kiếm cho Bảo: "Kiểm tra hộ anh." Hai giây sau: "Á."'],
 'chuyên gia rồi mếu','shinai','tre cọ tay','Giấu ngón tay, cầm kiếm lại.')
k('day-men','Dây men','mot',['ban'],'ghế dài','thuong',25,13,
 ['Buộc dây men sau đầu, tay làm nhanh như máy.','Buông ra. Hai dây dài lệch nhau cả gang.','Tháo, buộc lại. Lệch y như cũ, đổi bên.'],
 ['Lấy tay bẻ cho một bên ngắn lại bằng niềm tin.','Người phía sau thò tay buộc hộ trong một giây rồi đi.','Đội luôn, nghiêng đầu để hai dây trông bằng nhau.'],
 'qua khe men chỉ thấy mắt đảo; người đọc bằng vai và cổ','men','dây rít','Đứng nghiêm, dây vẫn lệch.',dung=12)
k('tap-ngau','Tập cho ngầu','mot',['ban'],'giữa sảnh','vua',30,10,
 ['Quay lưng về phía máy quay, kiếm vác vai, ngoái đầu lại.','Đợi gió. Không có gió.','Tự lấy tay phẩy cho hakama bay.'],
 ['Có gió thật, tenugui bay dính vào mặt.','Giữ dáng lâu quá, chuột rút cổ.','Chị Hạnh bật quạt máy giúp, số 3.'],
 'lạnh lùng gượng gạo','shinai, quạt','một nốt shakuhachi, tắt giữa chừng','Bỏ dáng, gãi đầu.',dung=18)
k('nhac-chan','Ngón chân','mot',['ban'],'giữa sảnh','thuong',20,9,
 ['Tập suri-ashi, lướt rất êm.','Ngón út gặp chân ghế dài.','Đứng im. Mười giây không thở.'],
 ['Tiếp tục lướt, êm hơn, chậm hơn, mắt ngấn nước.','Cúi chào cái ghế.','Fumikomi bằng chân kia cho quên.'],
 'mím môi, cánh mũi phập phồng','ghế dài','cộp, rồi im tuyệt đối','Đi được ngay, tập tễnh.')
k('nuoc-chai','Chai nước','mot',['ban'],'ghế dài','thuong',20,8,
 ['Đang đeo men, khát quá, cầm chai nước lên uống.','Miệng chai gõ cạch vào nan men.'],
 ['Thử nghiêng đầu ba góc khác nhau. Cạch, cạch, cạch.','Lấy ống hút ra, thao tác của người đã từng trải.','Đổ thẳng qua men. Gật đầu hài lòng.'],
 'đọc bằng cổ và vai','men, chai nước','cạch','Đặt chai xuống.')
k('kiem-noi','Micro shinai','mot',['ban'],'giữa sảnh','vua',35,10,
 ['Cầm ngược shinai, gõ gõ vào đầu chuôi như thử micro.','Mấp máy hát, tay đưa ra phía khán giả tưởng tượng.','Lên nốt cao, quỳ một gối.'],
 ['Có tiếng vỗ tay thật. Một người. Thầy.','Mở mắt ra, đang quỳ trước cô lao công.','Cúi chào bốn phía, có mời cả cọc rơm lên chào.'],
 'say sưa','shinai','chỉ có tiếng thở và gõ chuôi, không có lời hát','Kiếm quay một vòng về lại hông.',dung=25)
k('lat-zekken','Zekken ngược','mot',['ban'],'trước bảng tên','vua',30,9,
 ['Thấy ai cũng nhìn bụng mình.','Ưỡn ngực, tưởng được ngưỡng mộ.','Nhìn xuống: zekken đeo ngược.'],
 ['Trồng cây chuối cho mọi người đọc.','Giả vờ là chữ nghệ thuật.','Xoay lại. Giờ thì lộn trái.'],
 'hãnh diện rồi đơ','zekken','không','Lấy hai tay che bụng.')
k('khoi-dong','Khởi động quá đà','mot',['ban'],'giữa sảnh','thuong',20,10,
 ['Xoay cổ, xoay vai, xoay hông, càng lúc càng nhanh.','Nghe "rắc" một tiếng to.','Dừng. Kiểm tra từng bộ phận.'],
 ['Hóa ra là cây shinai trên giá.','Thấy khỏe hơn hẳn, xoay tiếp bên kia để "rắc" cho đều.','Đi thẳng tới ghế, ngồi xuống, tập xong.'],
 'nhiệt tình, nghi ngờ','không','rắc','Đứng nghiêm, cổ còn hơi vẹo.')
k('vo-sam-seme','Seme cây cột','mot',['ban'],'cây cột','thuong',25,11,
 ['Vào chudan trước cây cột, từ từ ép tới.','Cột không lùi. Lùi lại nửa bước, tôn trọng.','Đổi góc. Cột vẫn giữ trung tâm.'],
 ['Cúi chào: "Em thua."','Đánh nhẹ một cái, tự giơ cờ cho cột.','Nói nhỏ với người đi qua: "Nó đọc được mình."'],
 'nghiêm túc tuyệt đối','shinai','sàn gỗ kêu nhẹ','Tra kiếm, chào cột.',dung=20)
# ------------------------------------------------ TỪ HAI NGƯỜI
k('nguoi-doi-dien-cui','Cúi chào không dứt','nhieu',['ban','bao'],'cửa sảnh','thuong',25,12,
 ['Hai người cúi chào nhau. Đứng lên cùng lúc, thấy người kia còn cúi, vội cúi lại.','Lệch nhịp. Cúi nữa. Thấp hơn.'],
 ['Hai cái đầu cụng nhau. Cùng cúi xin lỗi. Cụng nữa.','Cả hai xuống tới zarei, nằm chào.','Chị Hạnh đi qua giữa, hai người đứng nghiêm.'],
 'lễ phép tăng dần thành hoảng','không','cốp','Bạn đứng thẳng, Bảo vẫn còn cúi.')
k('mui-lan','Cái kẹp mũi','nhieu',['hanh','bao'],'ghế dài','thuong',20,10,
 ['Từ sau vụ kote, Chị Hạnh ngồi đọc sách, mũi kẹp một cái kẹp phơi đồ, mặt bình thản.','Bảo đi tới, há miệng định hỏi.'],
 ['Chị lấy sẵn cái kẹp thứ hai, kẹp cho Bảo.','Cả hàng ngồi phía sau đều đã kẹp.','Chị nhìn sang bạn. Nhìn rất lâu.'],
 'bình thản','kẹp phơi đồ','tách','Mọi người gỡ kẹp cùng lúc, coi như không có gì.',can='mui')
k('gia-cua-khoa','Bảng giá sống','nhieu',['khoa','bao'],'giá đồ','thuong',25,13,
 ['Bảo khoe đôi kote mới. Khoa chỉ liếc: "Bốn mũi, da máy, đi được một mùa."','Bảo khoe men. "Đẹp. Của ai cho mượn vậy?"'],
 ['Thầy đi qua. Khoa nhìn bộ đồ cũ của thầy, quỳ xuống.','Bảo hỏi: "Còn em?" Khoa nghĩ lâu quá, Bảo bỏ đi.','Bảo hỏi giá bộ của Khoa. Khoa nhìn trước nhìn sau: "Đừng nói vợ anh."'],
 'chuyên gia, xẹp dần','kote, men','không','Khoa liếc đồ bạn, gật nhẹ, không nói giá.')
k('tra-chu-tu','Ly trà của chú Tư','nhieu',['tu','ban'],'bàn thấp','thuong',25,12,
 ['Chú Tư rót trà cho bạn, rót tới tràn mới dừng.','Bạn uống một ngụm. Mắt mở to dần.'],
 ['"Trà này chú pha từ thứ Hai."','Bạn hô "Men!" không kiểm soát, chú gật: "Tỉnh chưa?"','Chú rót ly hai. Bạn nhìn vào máy quay, cầu cứu.'],
 'lịch sự cố gắng','bình trà, ly','rót nước rất dài','Bạn đặt ly xuống, chú rót đầy lại.',tha='tra')
k('dep-1','Dép ai','nhieu',['tu','bao','vy'],'thềm cửa','thuong',15,11,
 ['Hàng dép xếp thẳng tắp ngoài thềm. Chú Tư đếm. Đếm lại.','Cầm lên một chiếc màu xanh, một chiếc màu nâu.'],
 ['Nhìn từng bàn chân người đi qua.','Mang luôn, đi rất ngẩng cao đầu.','Hỏi Bảo. Bảo rút chân vào trong hakama.'],
 'điều tra viên','dép tổ ong','dép kéo lẹp kẹp','Chú nhìn chân bạn.',tha='dep')
k('dep-2','Dép ai, phần hai','nhieu',['tu','khoa'],'thềm cửa','vua',15,12,
 ['Chú Tư dán một tờ giấy lên cột: "Ai cầm nhầm dép xanh, chú không giận."','Đứng cạnh tờ giấy, khoanh tay, rất giận.'],
 ['Khoa chấm: "Dép tổ ong đời đầu, bản đó giờ hiếm."','Vy đọc xong, nhìn xuống chân mình, đi lùi ra.','Gió thổi tờ giấy dính vào mặt chú.'],
 'giận có giáo dục','tờ giấy','không','Chú chỉ vào tờ giấy.',can='dep',tha='dep2')
k('dep-3','Dép ai, hồi kết','nhieu',['tu','thay'],'thềm cửa','hiem',30,13,
 ['Thầy bước ra thềm. Chân trái dép nâu, chân phải dép xanh.','Chú Tư nhìn thấy. Thời gian ngừng.'],
 ['Chú cúi chào thật sâu, mang chân đất đi về.','Thầy: "Dép võ đường rộng rãi." Chú: "Dạ, rộng rãi."','Chú gỡ tờ giấy xuống, nhai.'],
 'nhận ra sự thật','dép, tờ giấy','một tiếng mõ','Hai người cùng nhìn bạn, im lặng.',can='dep2')
k('quat-may','Chiến tranh quạt máy','nhieu',['bao','khoa','vy'],'cạnh quạt','thuong',25,13,
 ['Trời nóng, một cây quạt, ba người. Quạt quay tới ai người đó giang tay áo.','Bảo lén giữ đầu quạt lại.'],
 ['Hai người kia đi theo hướng quạt như hoa hướng dương.','Thầy tới, đứng yên trước quạt. Không ai nói gì nữa.','Vy rút phích. "Tĩnh tâm tự nhiên mát."'],
 'sung sướng theo nhịp quay','quạt máy','quạt cọt kẹt','Quạt quay về phía bạn, ba cái đầu quay theo.')
k('dien-thoai-mokuso','Chuông lúc mokuso','nhieu',['bao','thay','hanh'],'hàng ngồi','thuong',30,13,
 ['Cả hàng nhắm mắt mokuso. Im phăng phắc.','Điện thoại rung bần bật trong túi ai đó. Không ai mở mắt.','Rung lần hai. Từng người lén hé một mắt.'],
 ['Là của thầy. Mọi người nhắm mắt lại, rất chặt.','Bảo nghe máy, thì thầm: "Má, con đang mokuso."','Tài xế gọi: "Anh ơi, em tới cổng rồi." Ba người cùng định đứng dậy.'],
 'nhắm một mắt','điện thoại','rung trên sàn gỗ','Mọi người nhắm lại ngay.')
k('ho-diem','Trọng tài tay ngang','nhieu',['bao','ban','khoa'],'mép sân','thuong',25,11,
 ['Hai người đi ngược chiều, né cùng bên, rồi cùng bên kia, ba lần.','Khoa đứng ngoài giơ tay như phất cờ.'],
 ['"Hansoku, ra khỏi lối đi."','Hai người vào sonkyo, chào, rồi mới đi qua nhau.','Khoa phất cờ cho người thứ ba vừa lách qua giữa.'],
 'lịch sự bế tắc','hai cái quạt giấy làm cờ','chân lướt','Bạn bước thẳng, Bảo dạt ra.')
k('vy-lau-san','Đua lau sàn','nhieu',['vy','bao'],'dọc sảnh','vua',30,12,
 ['Vy và Bảo chống giẻ ở vạch, nhìn nhau.','Lao đi, mông cao hơn đầu.','Vy dẫn trước, ngoái lại cười.'],
 ['Rồi hết sàn. Tiếng "rầm" ngoài khung hình.','Thầy đứng cuối đường chạy. Cả hai thắng gấp, dừng ngay ngón chân thầy.','Chú Tư lau rất chậm ở làn ba, về nhất vì đi từ đầu.'],
 'quyết thắng','giẻ lau','chân trần dồn dập','Hai người dạt sang hai bên bạn.')
k('chi-hanh-doc','Đọc đòn quá giỏi','nhieu',['hanh','bao'],'giữa sảnh','vua',25,11,
 ['Bảo rón rén tới sau lưng định hù.','Chị Hạnh không quay lại: "Chân phải."','Bảo đổi chân. "Trái."'],
 ['Bảo đứng một chân, bí.','Bảo bỏ cuộc quay đi. "Dây hakama tuột rồi."','Bảo hù được thật. Chị không nhúc nhích. Ba giây sau mới: "A."'],
 'bình thản và cụt hứng','không','sàn kẽo kẹt','Chị nói số bước bạn vừa đi.')
k('chup-anh','Chụp ảnh đội','nhieu',['khoa','bao','vy','tu'],'giữa sảnh','vua',40,13,
 ['Khoa đặt điện thoại hẹn giờ, chạy về hàng.','Mọi người gồng mặt nghiêm. Đếm ba, hai.','Điện thoại đổ xuống.'],
 ['Ảnh ra: trần nhà, rất nét.','Lần hai Khoa chạy, trượt, có mặt trong ảnh dưới dạng một vệt mờ.','Chụp được, chỉ thầy đứng phía sau là cười.'],
 'gồng, tan rã','điện thoại','tiếng tách','Mọi người vẫy bạn vào hàng.')
k('muon-bang','Mượn chút','nhieu',['bao','ban'],'ghế dài','thuong',20,11,
 ['Bảo mượn tenugui. Rồi mượn dây. Rồi mượn kote.','Bạn đưa hết món này tới món kia, mỗi lúc một chậm.'],
 ['Bảo mặc đủ bộ của bạn, chào: "Anh tập không? Đồ đâu?"','Bảo trả lại: một chiếc kote. Chiếc kia "đang phơi".','Bảo mượn luôn chỗ ngồi.'],
 'rộng lượng cạn dần','tenugui, dây, kote','không','Bảo ôm đồ đứng nghiêm.')
k('sua-dong-tac','Chuỗi sửa lỗi','nhieu',['vy','khoa','tu','thay'],'góc tập','thuong',30,14,
 ['Vy sửa tay cho người mới. Khoa sửa tay cho Vy. Chú Tư sửa tay cho Khoa.','Một hàng dài người sửa tay cho nhau.'],
 ['Thầy đứng cuối hàng, nhìn. Tất cả bỏ tay xuống.','Người mới quay lại, sửa tay cho thầy. Đúng thật.','Sửa xong cả hàng cầm ngược hết.'],
 'ai cũng là sư phụ','shinai','không','Cả hàng quay sang nhìn tay bạn.')
# ------------------------------------------------ PHẢN ỨNG THEO BẠN
k('bo-quen','Bạn đi đâu rồi','phanung',['ban'],'giữa sảnh','thuong',10,13,
 ['Đứng chờ. Nhìn vào máy quay. Nhìn đi.','Gõ gõ vào màn hình từ phía trong, áp mặt nhìn ra.','Lấy tay che mắt nhìn xa xa.'],
 ['Ngồi xuống, mở bánh mì ra ăn. Bạn quay lại, giấu vào men.','Thì thầm với NPC: "Chắc đi lấy nước." Cả hai gật.','Tự bấm thử phím tưởng tượng, tự đi được, giật mình.'],
 'chán, tò mò, chột dạ','bánh mì','gõ kính','Bánh mì biến mất, nuốt vội.',dung=60)
k('bo-quen-lau','Bạn đi thật rồi','phanung',['ban','hanh','bao'],'giữa sảnh','vua',20,14,
 ['Đèn sảnh hạ bớt. Mọi người thôi giữ dáng, ngồi xuống thở.','Chị Hạnh cởi dép ra xoa chân. Bảo hát.'],
 ['Bạn động chuột: đèn bật, tất cả ở đúng vị trí, hơi thở hổn hển.','Có người vào quét, quét luôn quanh chân nhân vật.','Họ bắt đầu đóng vai bạn: "Để tao đánh men, à hụt."'],
 'tan ca','chổi, dép','tiếng thở dài tập thể','Về vị trí trong nửa giây.',dung=180)
k('thua-1','Thua về','phanung',['ban'],'cửa sảnh','thuong',10,10,
 ['Vào sảnh, đứng yên một lúc.','Diễn lại đòn vừa thua bằng tay không, chậm rãi.','Dừng ở chỗ sai. Gật gù.'],
 ['Diễn lại, lần này thắng, tự giơ cờ cho mình rất nhỏ.','Chỉ vào chân mình, mắng nó.','Chú Tư đưa ly trà. Không nói gì. Đỡ hẳn.'],
 'tiếc, rồi tỉnh ra','không','không','Hít một hơi, về tư thế.',xong='thua')
k('thua-3','Thua ba trận','phanung',['ban','tu','hanh'],'cửa sảnh','thuong',20,13,
 ['Bước vào, cả sảnh đang ồn bỗng im. Ai cũng rất tử tế.','Bảo kéo ghế. Vy quạt.'],
 ['Chị Hạnh: "Chị từng thua một năm." Dừng. "Năm lớp Một."','Chú Tư rót trà. Mùi trà làm bạn quên hẳn trận đấu.','Cọc rơm được đẩy tới trước mặt: đối thủ vừa sức.'],
 'ngượng vì được thương','ghế, ly trà','sảnh im bớt','Mọi người giải tán như tình cờ.',thua=3)
k('thua-5','Đánh thử cọc rơm','phanung',['ban'],'góc tập','vua',40,13,
 ['Đứng trước cọc rơm, xin một trận lấy lại tinh thần.','Chào. Sonkyo. Cọc rơm không sonkyo.','Đánh một men thật đẹp.'],
 ['Cánh tay cọc rơm bật lại trúng mặt. Aiuchi.','Bảng tên võ đường: thẻ cọc rơm được treo cao hơn một hàng.','Thắng! Chạy một vòng. Chào lại cọc rơm, lễ phép.'],
 'mong manh','cọc rơm','rơm xào xạc','Chào cọc rơm rồi thôi.',thua=5)
k('thang-1','Thắng về','phanung',['ban'],'cửa sảnh','thuong',10,9,
 ['Bước vào, mặt lạnh như chưa có gì.','Đi ngang qua NPC chậm hơn bình thường.','Không ai hỏi. Đi lại lần nữa, chậm hơn.'],
 ['Ho một tiếng. Vẫn không ai hỏi.','Bảo hỏi: "Anh mới tới hả?"','Chị Hạnh, không ngẩng lên: "Men thứ hai đẹp." Cười cả buổi.'],
 'giấu đầu hở đuôi','không','bước chân cố ý hơi to','Thôi không khoe nữa.',xong='thang')
k('thang-5','Chuỗi thắng','phanung',['ban','bao','vy','khoa'],'cửa sảnh','vua',30,12,
 ['Bạn đi tới đâu mọi người dạt ra tới đó, sàn như tự mở.','Bảo xin chữ ký lên đầu mình.'],
 ['Hào quang tới cái cửa thì cụng đầu vào xà.','Khoa định giá lại đồ bạn: "Tăng rồi."','Thầy gọi tên bạn. "Lau sàn."'],
 'thần thái rồi về với đất','bút lông','bước chân vang','Mọi người bình thường lại.',thang=5,tha='chuoi')
k('dut-chuoi','Đứt chuỗi thắng','phanung',['ban','bao'],'cửa sảnh','vua',20,10,
 ['Bảo đang giơ tấm giấy "8 TRẬN THẮNG" chờ ở cửa.','Thấy mặt bạn. Lật tấm giấy lại.'],
 ['Mặt sau: "KHÔNG SAO ĐÂU", viết sẵn từ trước.','Mặt sau: danh sách đi chợ.','Bảo ăn luôn tấm giấy.'],
 'nhanh trí','tấm giấy','giấy sột','Bảo giấu tấm giấy sau lưng.',xong='thua',can='chuoi')
k('khuya','Nửa đêm','phanung',['ban'],'giữa sảnh','thuong',30,13,
 ['Sảnh chỉ còn một ngọn đèn. Nhân vật ngáp, mắt nhắm mắt mở.','Đứng ngủ, kiếm chống cằm.'],
 ['Chỉ đồng hồ. Chỉ bạn. Chỉ đồng hồ.','Mộng du tập suburi, rất đúng kỹ thuật, hơn lúc thức.','Chăn từ đâu rơi xuống vai. Chú Tư rón rén đi ra.'],
 'díp mắt','shinai, chăn, đồng hồ','dế kêu, thạch sùng','Mở mắt, tỉnh được đúng bốn giây.',gio=(23,4))
k('sang-som','Sáng tinh mơ','phanung',['ban','tu'],'thềm cửa','thuong',30,11,
 ['Năm giờ sáng, chú Tư đã tập dưỡng sinh ngoài thềm bằng shinai.','Vẫy bạn vào tập cùng. Động tác chậm vô tận.'],
 ['Bạn thấy oải hơn cả đấu ba trận.','Chú dừng giữa động tác. Chú ngủ rồi.','Chú: "Tuổi trẻ dậy sớm vậy là có chuyện buồn hả con?"'],
 'ngái ngủ và rạng rỡ','shinai, bình trà','gà gáy xa','Chú vẫn tập một mình.',gio=(4,7))
k('lau-khong-gap','Lâu quá không gặp','phanung',['ban','bao','hanh'],'cửa sảnh','thuong',60,13,
 ['Bạn vào sảnh. Mạng nhện trên giá đồ của bạn.','Mọi người dừng lại, nheo mắt nhìn.'],
 ['Bảo: "Anh là người mới hả? Để em chỉ."','Chị Hạnh đưa lại cây kiếm, đã bôi dầu sẵn. "Biết em sẽ quay lại."','Con nhện dọn đồ dời nhà, quay lại chào.'],
 'ngại, ấm lòng','mạng nhện, shinai','cửa kéo kẽo kẹt','Mọi người vẫy tay.',vang=3)
k('do-moi','Đồ mới','phanung',['ban','khoa'],'phòng thay đồ ra sảnh','thuong',15,11,
 ['Mặc đồ mới bước ra, đi cứng đơ vì sợ nhăn.','Đứng ở chỗ nhiều ánh sáng nhất.'],
 ['Quên gỡ tem giá sau lưng. Khoa gỡ hộ, đọc giá, ngồi xuống.','Màu chàm dính hết ra tay. Lỡ quệt lên mặt.','Áo mới kêu sột soạt, mokuso ai cũng nghe.'],
 'trưng bày','tem giá','vải mới sột soạt','Đi lại bình thường, tem vẫn còn.',moi=1)
k('len-cap','Thẻ tên lên hàng','phanung',['ban','thay','vy'],'trước bảng tên','thuong',60,13,
 ['Thầy treo thẻ tên của bạn lên hàng trên.','Bạn nhìn thẻ. Lùi ra nhìn. Lại gần nhìn.'],
 ['Thẻ rơi. Bạn chụp được bằng tốc độ chưa từng có trong trận.','Vy: "Chúc mừng! Giờ anh dạy em nhé." Mặt bạn tái đi.','Thẻ hơi nghiêng. Cả đêm không ai ngủ được cho tới khi có người chỉnh lại.'],
 'rưng rưng, hoảng nhẹ','thẻ gỗ','gỗ gõ gỗ','Chỉnh thẻ lại ngay ngắn.',len=1)
# ------------------------------------------------ HIẾM
k('an-mung-som','Ăn mừng sớm','hiem',['bao','hanh','ban'],'sân ở sảnh','hiem',90,14,
 ['Bảo đánh trúng một men đẹp. Trọng tài giơ cờ.','Bảo nhảy lên, giơ hai tay, chạy vòng.','Trọng tài hội ý. Vẫy chéo hai cờ phía dưới: torikeshi.'],
 ['Bảo đứng im giữa cú nhảy thứ hai, đáp xuống rất khẽ.','Bảo ăn mừng tiếp nhưng chậm dần, chuyển thành bài khởi động.','Chị Hạnh: "Đẹp lắm. Tiếc thật." Chụp một tấm.'],
 'đỉnh cao và vực thẳm','cờ trọng tài','trống, rồi tắt','Trận tập tan, ai về chỗ nấy.')
k('thay-cuoi','Thầy cười','hiem',['thay','ban','bao','khoa'],'giữa sảnh','cuc',240,12,
 ['Thầy đọc tờ giấy trên cột. Khóe miệng thầy nhích lên nửa phân.','Cả sảnh chết lặng.'],
 ['Có người đánh rơi khay ly.','Bảo khóc.','Khóe miệng về chỗ cũ. "Các em nhìn gì?" Sau này không ai tin bạn đã thấy.'],
 'nửa phân','tờ giấy','im tới nghe được ruồi','Thầy đã nghiêm lại, bạn không chắc mình thấy gì.',dem=15)
k('coc-rom-song','Cọc rơm','hiem',['ban'],'góc tập','cuc',240,12,
 ['Nhân vật chào cọc rơm rồi quay đi.','Phía sau, cọc rơm cúi chào lại. Nhân vật không thấy. Chỉ bạn thấy.'],
 ['Quay phắt lại. Cọc rơm đứng yên. Nghiêng đầu nhìn nó rất lâu.','Lần này có gió. Có gió không?','Hôm sau thẻ tên cọc rơm có thật trên bảng.'],
 'vô tư','cọc rơm','rơm sột một tiếng','Cọc rơm đứng yên như chưa từng.',gio=(22,4))
k('doi-vai','Đổi vai','hiem',['ban','hanh'],'giữa sảnh','hiem',180,13,
 ['Nhân vật nhìn ra ngoài, giơ tay điều khiển như đang cầm chuột kéo bạn.','Kéo lên trên. Chờ. Kéo mạnh hơn.'],
 ['Lắc đầu: "Trễ quá."','Quay sang chị Hạnh: "Con này không nghe lời."','Tự vào seme, hết stamina, thở dốc.'],
 'nghiêm nghị của huấn luyện viên','không','tiếng nhấp chuột','Giật mình, đổi lại vai ngay.',dung=45,dem=8)
k('mua-dot','Mưa dột','hiem',['tu','bao','vy','thay'],'giữa sảnh','hiem',180,14,
 ['Một giọt nước rơi trúng đầu Bảo. Bảo dịch sang. Giọt nữa trúng tiếp.','Chú Tư đặt ly trà hứng. Vy đặt men ngửa hứng.'],
 ['Tiếng nhỏ giọt thành nhịp, cả hội vô thức suburi theo.','Thầy bước đúng giữa các giọt, khô nguyên.','Chú Tư uống ly vừa hứng: "Nhạt hơn trà chú."'],
 'chịu trận','ly, men, xô','mưa mái tôn, tách tách','Mọi người hứng nước tiếp quanh bạn.')
k('hop-mat-doi-thu','Đối thủ ghé chơi','hiem',['ban','bao'],'cửa sảnh','hiem',120,13,
 ['Đối thủ vừa thắng bạn bước vào sảnh. Hai bên nhìn nhau, nhạc trùm nổi lên.','Đi về phía nhau. Rất chậm.'],
 ['"Lúc nãy tôi để quên khăn."','Cùng rút ra... danh thiếp quán phở gần đó.','Hỏi: "Đòn cuối của anh, chỉ lại được không?" Hai người tập tới khuya, bạn thấy bóng họ sau shoji.'],
 'căng rồi hiền','tenugui','trống trầm, tắt phụt','Đối thủ cúi chào bạn.',xong='thua',dem=5)
# ------------------------------------------------ GÓI ĂN MỪNG
# (mã, tên, chủ đề, [(động tác, giây)], máy quay, tiếng, cách mở, khi thua hụt)
G=[
('khong-co-gi','Không Có Gì Đâu','Khiêm tốn, cố lắm mới giấu được',[('Quay lưng lại đấm khẽ ba cái vào không khí, quay lại mặt lạnh tanh',5.6),('Phủi bụi vai, nhìn thẳng, khóe miệng lọt ra nụ cười rồi giật lại',5.2),('Cúi chào hơi lâu, vai rung bần bật, đứng lên mặt nghiêm',5.6)],'Ngang ngực, máy đứng yên, cắt chậm hơn cần thiết nửa giây','Im lặng, tiếng vải, một tiếng mõ nhỏ ở cuối','Có sẵn'),
('chu-nha','Chủ Nhà Hiếu Khách','Thắng xong lo tiếp đãi',[('Rót trà mời đối thủ, ly của mình đầy hơn',6),('Kéo ghế, phủi ghế, mời người thua ngồi',5),('Gói bánh mì đưa mang về, dặn đi đường cẩn thận',6)],'Từ sau vai đối thủ, nhìn lên','Rót nước, ghế kéo, quạt máy','Thắng 10 trận'),
('giao-su','Giáo Sư Zanshin','Phân tích chiến thắng không ai hỏi',[('Dùng mũi shinai vẽ lên sàn sơ đồ đòn cuối, càng vẽ càng rối',7),('Chiếu lại đòn bằng tay không, tự đóng hai vai, tự thua một lần',7),('Đẩy gọng kính không tồn tại, gật với chính mình',4)],'Máy từ trên xuống ở động tác vẽ, sau đó cận mặt','Phấn viết bảng, một người vỗ tay lẻ','Đọc hết 29 trang sách'),
('quen-tay','Tay Nhanh Hơn Não','Người thắng nhưng đồ đạc thì không',[('Ném kote lên bắt sau lưng, trượt, bắt lại bằng chân',5),('Tra kiếm vào hông thật oai, trượt ba lần, lần bốn kẹp nách',6),('Vuốt tóc, tenugui bay ra, kéo theo luôn vẻ ngầu',5)],'Chếch thấp, đẩy tới chậm như phim, rồi giật lùi khi hỏng','Trống phim đứt đoạn','Thua 3 trận liền rồi thắng'),
('ngu-ngon','Dễ Như Ngủ','Buồn ngủ vì thắng dễ quá',[('Ngáp, chống shinai ngủ đứng, đổ nghiêng, tự đỡ',6),('Lấy men làm gối, chỉnh gối hai lần cho đúng ý',6),('Mộng du vào chudan, vẫn đúng tư thế',5)],'Máy đứng yên ở tầm sàn','Dế, một tiếng ngáy','Thắng 2:0 dưới 60 giây'),
('gia-dinh','Gọi Về Nhà','Thắng thì phải khoe má',[('Gọi điện: "Má, con thắng!" Nghe. Nghe tiếp. "Dạ, con ăn rồi."',7),('Giơ điện thoại quay một vòng cho má xem sảnh, má chỉ thấy trần',6),('Cúi chào điện thoại, cúi thấp hơn cả chào thầy',5)],'Cận mặt, ngang mắt','Tiếng má nghe loáng thoáng, không rõ lời','Vào sảnh 7 ngày khác nhau'),
('trum-cuoi','Trùm Cuối','Tự thắp sáng cho mình như trùm game',[('Đi chậm về máy, đèn từng cột bật theo bước, bước cuối đèn hỏng',7),('Cắm shinai đứng xuống sàn, không đứng, giữ bằng một ngón tay cho tới hết cảnh',6),('Thanh máu trùm tên mình hiện ra, còn một vạch, vội lấy tay che',5)],'Từ thấp lên, lùi theo bước','Hợp xướng trầm, tắt theo đèn','Thắng Musashi hai kiếm'),
('dong-doi','Có Phước Cùng Hưởng','Cả đội ăn mừng, bạn chịu trận',[('Đội tung bạn lên, lần ba quên đỡ',6),('Năm người cùng cúi chào, lệch nhau thành làn sóng',5),('Chụp ảnh đội, bạn bị che đúng cái mặt',6)],'Máy lùi rộng, có người chạy qua ống kính','Hò dô, dép lẹp kẹp','Thắng một trận đội'),
('tinh-lang','Tĩnh','Gói duy nhất không hài',[('Quay về phía sân, cúi chào thật sâu, giữ ba giây',6),('Lau dọc thân shinai bằng khăn, chậm, một lần',7),('Ngồi seiza đặt men trước mặt, nhắm mắt, một hơi thở thấy khói',8)],'Rất xa, rất chậm, ngược sáng','Gió qua shoji','Đạt 1 Dan'),
]
