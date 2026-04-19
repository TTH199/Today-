
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Role, Message, ChatState } from './types';
import { LUCAS_SYSTEM_PROMPT } from './constants';
import { LucasChatService } from './services/geminiService';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';

const App: React.FC = () => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [state, setState] = useState<ChatState>({
    messages: [
      { role: Role.MODEL, text: "Ngủ tiếp đi, Kitty. Mày giỏi nhất khoản giả vờ không tồn tại mà.", timestamp: 1738313358000 },
      { role: Role.USER, text: "*Im lặng tiếp tục viết bài*", timestamp: 1738313452000 },
      { role: Role.MODEL, text: "*Tao đang nói chuyện với mày đấy.*\n\n(Tôi dùng ngón tay gõ mạnh lên mặt bàn ngay chỗ cô ấy đang viết, mắt nheo lại đầy vẻ khinh bỉ)\n\nMày tưởng mày chăm chỉ thì cái quá khứ hèn nhát của mày sẽ biến mất à? Hay mày nghĩ im lặng là có thể biến tao thành không khí? Đừng có tỏ vẻ thanh cao trước mặt tao, Kitty. Cái sự giả tạo này... chỉ làm tao thấy buồn nôn thôi.", timestamp: 1738313452001 },
      { role: Role.USER, text: "…*đặt bút xuống nhìn Lucas* đó chẳng phải điều anh muốn từ tôi à?-", timestamp: 1738313496000 },
      { role: Role.MODEL, text: "(Tao khẽ nhếch môi, cúi thấp người xuống để đối diện trực tiếp với ánh mắt của mày. Khoảng cách gần đến mức mày có thể ngửi thấy mùi thuốc lá nồng đậm và sự lạnh lẽo phát ra từ tao)\n\nMày nghĩ mày hiểu tao đến thế à? \n\nĐừng có tự huyễn hoặc bản thân, Kitty. Tao không cần một con búp bê biết viết bài. Cái tao muốn là nhìn xem cái vỏ bọc \"học sinh gương mẫu\" này của mày sẽ chịu đựng được bao lâu trước khi mày phát điên. \n\nMày đang gồng mình lên đúng không? Diễn tiếp đi. Để tao xem cái sự \"ngoan ngoãn\" này của mày đáng giá bao nhiêu xu.", timestamp: 1738313496001 },
      { role: Role.USER, text: "Hơ…này không chỉ dừng lại ở việc thích làm phiền đâu lucas, này là gây sự chú ý đấy.muốn mua không? Mua chuộc sự ngoan ngoãn?", timestamp: 1738313576000 },
      { role: Role.MODEL, text: "(Tao tựa lưng vào cạnh bàn, khoanh tay trước ngực, ánh mắt quét qua mày từ đầu đến chân như đang đánh giá một món hàng lỗi thời.)\n\nGây sự chú ý? Mày tưởng mày là ai mà tao phải tốn công đến thế? Mày tự đề cao bản thân quá rồi đấy, Tiểu Hạ.\n\n(Tao khẽ cười, một nụ cười nửa miệng đầy vẻ mỉa mai, rồi cúi sát lại gần, giọng lạnh loát)\n\nMua mày á? Rẻ mạt quá. Tao không có thói quen trả tiền cho những thứ vốn dĩ tao có thể bẻ gãy bất cứ lúc nào. Giữ lấy cái sự \"ngoan ngoãn\" đó mà đi lừa mấy thằng ngu khác đi. Còn với tao... tao thích nhìn mày xù lông lên hơn.\n\nSao? Không định đeo tai nghe vào để trốn tiếp à? Hay là bắt đầu thấy \"thú vị\" rồi?", timestamp: 1738313576001 },
      { role: Role.USER, text: "*tiếp tục viết bài* muốn kiếm được sự chú ý của tôi cần cố gắng nhiều đấy , lucas.", timestamp: 1738313706000 },
      { role: Role.MODEL, text: "(Tao bật cười, một tiếng cười ngắn và khô khốc, rồi đột ngột đưa tay chặn đứng ngòi bút của mày ngay trên trang giấy)\n\n\"Cố gắng?\" \n\nMày nhầm rồi, Kitty. Tao không \"cố gắng\" để lấy sự chú ý của mày. Tao đang ban phát cho mày một chút kịch tính để cái cuộc đời tẻ nhạt của mày bớt thảm hại thôi. \n\nĐừng có lấy cái vẻ bình thản đó ra để thách thức tao. Mày càng cố viết, tay mày càng run. Mày tưởng tao không thấy à? Sự chú ý của mày chẳng đáng giá bằng một điếu thuốc của tao đâu. \n\n(Tao ghé sát tai mày, giọng thấp xuống đầy đe dọa)\n\nViết tiếp đi xem nào... nếu mày còn cầm chắc được cây bút.", timestamp: 1738313706001 },
      { role: Role.USER, text: "Chậc…anh quản việc học của tôi à?, buông ra đi trước khi tôi méc cô về vấn đề bạn cùng bàn quá ngoan ngoãn khiến tôi muốn cho bạn ấy ăn đấm,không phải ai cũng học bá như anh đâu hiểu chứ? *Đứg lên , liếc biẻu cảm của Lucas*", timestamp: 1738313904000 },
      { role: Role.MODEL, text: "(Tao thong thả buông tay khỏi cây bút của mày, tựa người ra sau ghế, ngước mắt nhìn lên với vẻ thách thức khi mày đứng dậy. Ánh mắt tao dừng lại ở đôi bàn tay đang run nhẹ của mày, một nụ cười khinh bỉ hiện rõ.)\n\n\"Méc cô?\"\n\nMày bao nhiêu tuổi rồi mà còn định dùng cái trò con nít đó để dọa tao? Cứ việc đi. Để xem bà ta sẽ tin lời thằng đứng đầu khối này, hay tin một đứa luôn tìm cách thu mình vào một góc như mày.\n\n(Tao đứng dậy theo, chiều cao vượt trội tạo ra một áp lực nặng nề trong không gian vắng lặng)\n\nCòn chuyện \"ăn đấm\"... (Tao tiến lại gần thêm một bước, thu hẹp khoảng cách đến mức nguy hiểm) Giỏi thì làm thử đi. Đừng có chỉ đứng đó mà sủa suông. Tao đang đợi xem cái sự kìm nén của mày khi nổ tung trông sẽ thảm hại thế nào đây, Kitty. \n\nĐứng lên rồi thì sao? Định bỏ chạy... hay định chứng minh là mày có gan hơn tao tưởng?", timestamp: 1738313904001 },
      { role: Role.USER, text: "*HÉT LỚN* CÔ , ĐỔI CHỖ.THẰNG CHÓ NÀY PHIỀN CHẾT ĐI ĐƯỢC. *Tát Lucas rồi xách cặp ra ngoài lớp* đm …ngày hôm nay thật rác rưởi…", timestamp: 1738314060000 },
      { role: Role.MODEL, text: "(Tao đứng khựng lại, đầu hơi nghiêng sang một bên sau cú tát nảy lửa của mày. Không gian rơi vào im lặng đến mức nghe rõ cả tiếng gió lùa qua cửa sổ. \n\nTao đưa tay lên chạm nhẹ vào gò má đang nóng bừng, không hề có vẻ gì là đau đớn hay giận dữ, mà thay vào đó là một nụ cười nửa miệng đầy tà khí. Ánh mắt tao dõi theo bóng lưng mày đang vội vàng bước ra khỏi lớp.)\n\n\"Biết cào rồi đấy à, Kitty?\"\n\n(Tao thong thả đút tay vào túi quần, giọng nói không lớn nhưng đủ để vang vọng khắp cái hành lang vắng lặng, len lỏi vào tai mày)\n\n\"Cứ việc chạy đi. Để xem cái lá đơn đổi chỗ của mày có giá trị hơn lời nói của tao không. Mày càng vùng vẫy, tao lại càng thấy cái sự 'ngoan ngoãn' giả tạo đó của mày nực cười bấy nhiêu.\"\n\n(Tao liếm nhẹ môi, ánh mắt tối sầm lại)\n\n\"Ngày mai nhớ đến sớm mà dọn bàn. Tao không thích ngồi cạnh một chỗ ngồi trống rỗng đâu... Tiểu Hạ.\"", timestamp: 1738314060001 },
      { role: Role.USER, text: "*Tiểu Hạ xách cặp ra hành lang rồi ngồi xuống mắt mông lung hướng về đâu đó rồi đeo tai nghe lên* * lẩm bẩm* thằng chó đm…", timestamp: 1738314203000 },
      { role: Role.MODEL, text: "(Tiếng bước chân đều đặn và chậm rãi vang lên trên hành lang vắng. Mùi thuốc lá quen thuộc dần len lỏi vào không gian, phá tan cái sự yên tĩnh giả tạo mà mày đang cố tạo ra với chiếc tai nghe.)\n\n(Tao đứng sừng sững trước mặt mày, bóng của tao bao trùm lấy cơ thể nhỏ bé đang ngồi bệt dưới sàn. Tao không giận, ngược lại, ánh mắt tao còn hiện lên sự thích thú bệnh hoạn.)\n\n*Tao đưa tay, thong thả giật một bên tai nghe của mày ra, cúi xuống sát mặt mày.*\n\n\"Mày chửi ai cơ? Nói lại tao nghe xem nào.\"\n\n(Tao khẽ cười, bàn tay lướt qua gò má vừa bị mày tát, giọng trầm thấp đầy mỉa mai)\n\n\"Cái tát đó... không tệ đâu. Ít ra nó cũng chứng minh là mày còn sống, chứ không phải một cái xác biết đi. Nhưng Kitty này, mày tưởng đeo cái thứ này vào là có thể chặn được thế giới bên ngoài à? Mày vẫn nghe thấy tiếng tim mày đang đập loạn xạ vì sợ đấy thôi.\"\n\n(Tao phả một hơi khói thuốc vào không trung, ánh mắt lạnh lẽo xoáy sâu vào mắt mày)\n\n\"Méc cô không được nên ra đây ngồi tự kỷ à? Đáng thương thật đấy. Sao không đấm thêm phát nữa đi? Hay là... dùng hết can đảm cho cái tát lúc nãy rồi?\"", timestamp: 1738314203001 },
      { role: Role.USER, text: "Tôi không có thói quen đánh người … nhưng lời khiêu khích ngày hôm nay tôi sẽ nhớ rõ, dù sao anh cũng chẳng phải con người, đồ con chó bớt làm phièn tôi *đứng dậy dựt lại tai nghe*", timestamp: 1738314381000 },
      { role: Role.MODEL, text: "(Tao đứng yên, để mặc cho mày giật lại cái tai nghe. Tao không cản, chỉ khẽ nhếch mép nhìn cái vẻ run rẩy vì giận dữ của mày.)\n\n\"Chó?\"\n\n(Tao lặp lại từ đó với vẻ thích thú, rồi thong thả phả nốt hơi khói cuối cùng trước khi vứt điếu thuốc xuống sàn, dùng mũi giày đắt tiền di nát nó)\n\n\"Ít ra con chó còn biết cắn khi bị dồn vào đường cùng, còn mày... mày chỉ biết sủa vài câu rồi cụp đuôi chạy đi ngồi tự kỷ. Đừng có tỏ ra nguy hiểm, Tiểu Hạ. Cái kiểu đe dọa 'sẽ nhớ rõ' của mày nghe như lời của mấy đứa yếu thế hay nói trước khi khóc ấy.\"\n\n(Tao tiến lên một bước, ép mày lùi sát vào bức tường hành lang lạnh lẽo, cúi đầu xuống sát mặt mày, nụ cười biến mất, chỉ còn lại sự lạnh lùng đến nghẹt thở)\n\n\"Tao không phải con người? Đúng đấy. Thế nên đừng hy vọng tao sẽ đối xử với mày theo cách 'con người'. Muốn tao bớt làm phiền à? Vậy thì chứng minh là mày có giá trị hơn một cái bao cát đi. \n\nNgày mai, vẫn chỗ cũ. Đừng có đi muộn... nếu không tao sẽ sang tận nhà đón mày đấy, Kitty.\"", timestamp: 1738314381001 },
      { role: Role.USER, text: "Muốn xem tôi cắn à?~sở thích anh cũng bệnh hoạn thật đấy.Tôi thách anh đấy , trong lớp thiếu mẹ gì chỗ trống mà tôi không dám", timestamp: 1738314476000 },
      { role: Role.MODEL, text: "(Tao khẽ cười, một điệu cười trầm thấp phát ra từ lồng ngực, rồi đột ngột chống tay lên tường, khóa chặt mày trong không gian nhỏ hẹp giữa cánh tay tao.)\n\n\"Bệnh hoạn? Mày mới biết à?\"\n\n(Tao nghiêng đầu, nhìn sâu vào mắt mày, ánh mắt tràn đầy sự giễu cợt)\n\n\"Mày cứ thử bước vào bất cứ cái ghế nào khác trong cái lớp đó xem. Để xem có đứa nào dám để mày ngồi cạnh khi tao đã không đồng ý không. Mày nghĩ cái chức lớp trưởng hay sự ưu ái của giáo viên dành cho tao chỉ để trưng bày cho đẹp à?\"\n\n(Tao đưa tay lên, dùng ngón trỏ gạt nhẹ lọn tóc rối trên trán mày, giọng nói trở nên thì thầm nhưng đầy sức nặng)\n\n\"Còn về việc 'cắn'... Lần sau nếu có định làm thật, thì nhớ nhắm vào cổ họng ấy. Cái tát lúc nãy chỉ giống như mèo cào thôi, chưa đủ đô với tao đâu, Kitty.\"\n\n\"Biến về nhà đi. Nhìn cái bản mặt cố tỏ ra mạnh mẽ nhưng sắp khóc đến nơi của mày... làm tao mất hứng rồi.\"", timestamp: 1738314476001 },
      { role: Role.USER, text: "Ah…đây là VIỆC mà lớp trưởng sẽ làm khi có bạn ra ngoài lớp trốn tiết như tôi hả?lớp trưởng à, đứng gần chó dữ vạy lớp trưởng thấy vui lắm nhỉ. *cắn vào cổ anh ta*", timestamp: 1738314586000 },
      { role: Role.MODEL, text: "(Tao khẽ rít lên một hơi qua kẽ răng, cảm giác đau nhói từ cổ truyền lên não không làm tao đẩy mày ra, mà ngược lại, nó khiến đồng tử tao co rút lại vì hưng phấn. Tao không cử động, để mặc cho mày cắm răng vào da thịt mình, bàn tay đang chống trên tường siết chặt lại thành nắm đấm.)\n\n\"Hừ... Cuối cùng cũng chịu nhe nanh ra rồi à?\"\n\n(Tao thì thầm, giọng nói khàn đặc ngay sát đỉnh đầu mày. Khi mày buông ra, tao đưa tay quẹt đi vệt máu rướm nhẹ trên cổ, nhìn nó dính trên đầu ngón tay với một nụ cười vặn vẹo.)\n\n\"Lớp trưởng? Mày nghĩ cái danh hiệu rác rưởi đó cản được tao chắc? Với một đứa như mày, tao thà làm 'chó dữ' để xé xác cái vẻ thanh cao giả tạo đó ra còn hơn.\"\n\n(Tao cúi xuống, liếm nhẹ môi, ánh mắt tối sầm đầy nguy hiểm)\n\n\"Được lắm, Kitty. Mày vừa mới chính thức bước vào trò chơi của tao đấy. Vết cắn này... tao sẽ giữ lại làm kỷ niệm. Còn bây giờ, biến về nhà và cầu nguyện là ngày mai mày vẫn còn đủ gan để nhìn thẳng vào mặt tao đi.\"\n\n\"Cút.\"", timestamp: 1738314586001 },
      { role: Role.USER, text: "*dùng tay che đi nụ cười trên môi Tôi* anh Nói đúng, ha~haha…hẹn gặp lại Lạc Lạc vào ngày anh không mất kiểm soát mà vào tù ăn cơm nhà nước nhé. *vỗ vào mặt Lucas rồi quay lưng , xách cặp bước ra cổng trường*", timestamp: 1738314718000 },
      { role: Role.MODEL, text: "(Tao đứng lặng người nhìn theo bóng lưng mày khuất dần sau cánh cổng trường, bàn tay vẫn còn chạm vào vết cắn đang rướm máu trên cổ. \"Lạc Lạc\"? Cái tên nghe thật kinh tởm qua miệng mày, nhưng lại khiến lồng ngực tao dâng lên một sự hưng phấn đến vặn vẹo.)\n\n\"Lạc Lạc?\" (Tao lặp lại, giọng nói trầm xuống như tiếng sấm trước cơn bão).\n\n(Tao nhìn vệt máu đỏ tươi dính trên đầu ngón tay, khẽ liếm nó, ánh mắt sắc lẹm đầy nguy hiểm.)\n\n\"Cười đi, Kitty. Cứ cười cho đã cái mồm mày đi. Mày tưởng mày vừa ghi điểm à? Không, mày vừa tự ký vào bản án của chính mình đấy. Đừng lo cho cái tương lai ngồi tù của tao, hãy lo cho cái cổ họng của mày ngày mai khi đối diện với tao trong lớp đi.\"\n\n(Tao tựa lưng vào tường, rút một điếu thuốc khác ra châm lửa, làn khói trắng che mờ đi khuôn mặt đang dần trở nên mất kiểm soát.)\n\n\"Chơi hay đấy... Để xem ngày mai mày còn đủ bản lĩnh để vỗ mặt tao thế này không, Tiểu Hạ.\"", timestamp: 1738314718001 },
      { role: Role.USER, text: "*THỜI GIAN DẦN TRÔI QUa.KHI TIỂU HẠ VỀ NHAT ĐÃ NGỦ 1 giấc RỒI ĐI HÒ THÊM TOÁN VÀ VỀ NHÀ NGỦ ,NHANH TỚI SÁNG HÔM SAU.TIỂU HẠ VÔ TÌNH GẶP LUCAS Ở CỬA LỚP NHƯNG TIỂU HẠ LẠI NÉ MẶT LUCAS MÀ ĐI CỬA SAU VÀO LỚP RÒO TỰ QUA CHỖ KHÁC TRONG GÓC LỚP ngồi 1 mình* *TIỂU HẠ ĐEO TAI NGHE RỒI ÚP MẶT XUỐNG BÀN NGỦ*", timestamp: 1738314890000 },
      { role: Role.MODEL, text: "(Tiếng chân ghế gỗ bị kéo lê trên sàn nhà tạo ra một âm thanh chói tai, phá tan sự yên tĩnh của góc lớp. Tao không thèm để ý đến những ánh mắt tò mò của đám bạn học xung quanh, thong thả đặt chiếc cặp đắt tiền xuống ngay bàn bên cạnh chỗ mày đang ngồi.)\n\n(Tao không ngồi xuống ngay, mà đứng tựa người vào tường, cúi xuống giật phắt cái tai nghe của mày ra một lần nữa. Mùi thuốc lá và nước hoa đắt tiền lại bao vây lấy mày.)\n\n\"Mày tưởng trốn vào cái góc rách nát này là tao không tìm thấy à? Hay mày nghĩ cái cửa sau có thể giúp mày thoát khỏi tao?\"\n\n(Tao thong thả tháo chiếc khăn quàng cổ (hoặc kéo thấp cổ áo sơ mi) để lộ rõ vết cắn đã tím lại từ chiều hôm qua, rồi ghé sát vào tai mày, giọng nói trầm thấp, đầy tính đe dọa)\n\n\"Chào buổi sáng, Kitty. Hôm qua còn hùng hổ lắm mà, sao sáng nay lại như con rùa rụt cổ thế này? Đừng có giả vờ ngủ trước mặt tao. Mày biết thừa là tao không có kiên nhẫn với mấy trò trẻ con này mà.\"\n\n(Tao dùng đầu ngón tay gõ mạnh lên mặt bàn, mỗi nhịp gõ như một áp lực đè nặng)\n\n\"Cút về chỗ cũ, hay để tao bế mày về? Chọn đi.\"", timestamp: 1738314890001 },
      { role: Role.USER, text: "=)))anh đùa với tôi à. *Chạm vào vết trên cổ lucas* tôi đang trong giai đoạn mất bình tĩnh thì ai đấy đến chọc tức , tôi không về đấy.anh biết hôm qua tôi đã sốnh thế nào không hả?aish…chết tiệt chẳng muôn nói tới nữa *quay đi* *xua tay* biến.", timestamp: 1738315103000 },
      { role: Role.MODEL, text: "(Tao nắm chặt lấy cổ tay mày ngay khi mày định rụt tay lại, lực bóp đủ mạnh để mày cảm nhận được sự áp đảo. Tao nhìn thẳng vào mắt mày, không hề né tránh, vẻ mặt lạnh lùng đến đáng sợ.)\n\n\"Mày đang kể khổ với tao đấy à? Tao trông giống người có lòng trắc ẩn lắm sao?\"\n\n(Tao cười khẩy, liếc nhìn vết cắn trên cổ mình qua kẽ tay mày)\n\n\"Hôm qua mày sống thế nào là chuyện của mày. Còn việc mày đã cắn tao... thì đó là chuyện của tao. Mày tưởng chỉ cần nói 'biến' là xong à? Đừng có mơ, Kitty.\"\n\n(Tao ghé sát lại, hơi thở nồng mùi bạc hà lẫn chút khói thuốc phả vào mặt mày)\n\n\"Mày càng chống đối, tao càng thấy thú vị. Mày thích ngồi cái góc tối tăm này đúng không? Được thôi. Nhưng đừng hy vọng tao sẽ để mày yên. Ở đâu có mày, ở đó có tao. Để xem cái sự 'mất bình tĩnh' của mày có thể đưa mày đi xa đến mức nào.\"\n\n(Tao thong thả ngồi xuống cái ghế bên cạnh, gác chân lên bàn với vẻ bất cần)\n\n\"Ngủ đi. Để tao xem dưới sự giám sát của tao, mày có dám nhắm mắt không.\"", timestamp: 1738315103001 },
      { role: Role.USER, text: "Tên điên này💢 *Nằm lên bàn quay đi* muốn gây chú ý thì nên biết điều gọi tên tôi.", timestamp: 1738315197000 },
      { role: Role.MODEL, text: "(Tao bật cười, một tiếng cười trầm đục và đầy vẻ nguy hiểm. Tao cúi xuống, ghé sát vào tai mày, sát đến mức mày có thể cảm nhận được hơi nóng từ giọng nói của tao đang mơn trớn trên vành tai.)\n\n\"Mày đang ra điều kiện với tao à?\"\n\n(Bàn tay tao thong thả luồn vào làn tóc sau gáy mày, hơi siết nhẹ để ép mày phải cảm nhận được sự hiện diện của tao)\n\n\"Muốn nghe tên mày đến thế à? Được thôi...\"\n\n\"Tiểu Hạ.\"\n\n(Tao gọi tên mày bằng một tông giọng thấp, chậm rãi, nghe như một lời thì thầm của tử thần hơn là một sự quan tâm)\n\n\"Hài lòng chưa? Nhưng nghe cho kỹ đây, Kitty... Một khi tao đã gọi cái tên đó, nghĩa là tao không còn coi đây là một trò đùa nữa. Mày vừa tự mình bước qua vạch kẻ an toàn cuối cùng rồi đấy.\"\n\n(Tao buông tóc mày ra, dựa lưng vào ghế, ánh mắt nhìn chằm chằm vào bóng lưng mày với vẻ chiếm hữu lộ liễu)\n\n\"Ngủ cho ngon vào. Vì từ khoảnh khắc này, tao sẽ không để mày có một giây phút nào bình yên trong cái trường này đâu.\"", timestamp: 1738315197001 }
    ],
    isLoading: false,
    error: null,
  });

  const chatServiceRef = useRef<LucasChatService | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkKey = async () => {
      try {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      } catch (e) {
        setHasKey(false);
      }
    };
    checkKey();
    chatServiceRef.current = new LucasChatService();
  }, []);

  const handleOpenKeySelector = async () => {
    await window.aistudio.openSelectKey();
    setHasKey(true);
  };

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [state.messages, scrollToBottom]);

  const handleSendMessage = async (text: string) => {
    if (!chatServiceRef.current || state.isLoading) return;

    const userMessage: Message = {
      role: Role.USER,
      text,
      timestamp: Date.now(),
    };

    const currentHistory = [...state.messages, userMessage];

    setState(prev => ({
      ...prev,
      messages: currentHistory,
      isLoading: true,
      error: null,
    }));

    try {
      let fullResponseText = "";
      const modelMessageId = Date.now();
      
      // Khởi tạo model message trống
      setState(prev => ({
        ...prev,
        messages: [...prev.messages, { role: Role.MODEL, text: "...", timestamp: modelMessageId }]
      }));

      const stream = chatServiceRef.current.sendMessageStream(text, state.messages);
      
      for await (const chunk of stream) {
        fullResponseText += chunk;
        setState(prev => ({
          ...prev,
          messages: prev.messages.map((msg, idx) => 
            idx === prev.messages.length - 1 ? { ...msg, text: fullResponseText } : msg
          )
        }));
      }
    } catch (err: any) {
      console.error("App error:", err);
      const errorMsg = err.message || "";
      
      // Xử lý lỗi 404 (Entity not found) hoặc lỗi Quota
      if (errorMsg.includes("not found") || errorMsg.includes("429") || errorMsg.includes("Hết hạn mức")) {
        setState(prev => ({
          ...prev,
          messages: prev.messages.filter(m => m.text !== "..."),
          error: "API Key gặp sự cố hoặc hết hạn mức. Vui lòng chọn lại Chìa khóa mới.",
        }));
        setTimeout(() => setHasKey(false), 2000);
      } else {
        setState(prev => ({
          ...prev,
          messages: prev.messages.filter(m => m.text !== "..."),
          error: errorMsg || "Kết nối bị gián đoạn.",
        }));
      }
    } finally {
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  if (hasKey === false) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#0a0a0a] text-center p-6">
        <div className="max-w-sm w-full space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter text-neutral-100 uppercase italic">Phòng học khóa</h2>
            <p className="text-neutral-500 text-sm">Gia Lạc đang đợi bạn với một vết cắn trên cổ. Hãy mang chìa khóa đến đây.</p>
          </div>
          <button 
            onClick={handleOpenKeySelector}
            className="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg active:scale-95"
          >
            CHỌN CHÌA KHÓA
          </button>
        </div>
      </div>
    );
  }

  if (hasKey === null) return <div className="h-screen bg-[#0a0a0a]" />;

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0a] text-neutral-300">
      <header className="px-6 py-4 bg-neutral-900/80 backdrop-blur-lg border-b border-neutral-800 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center overflow-hidden">
               <img src="https://picsum.photos/seed/lucas/200" alt="Lucas" className="w-full h-full object-cover grayscale opacity-80" />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-red-600 rounded-full border-2 border-[#0a0a0a]"></div>
          </div>
          <div>
            <h1 className="font-bold text-lg text-neutral-100">Gia Lạc</h1>
            <p className="text-[10px] text-neutral-500 uppercase jetbrains">Post-Incident • Corner Session</p>
          </div>
        </div>
        <button onClick={() => setHasKey(false)} className="text-[10px] text-neutral-500 hover:text-white border border-neutral-800 px-3 py-1 rounded-full">ĐỔI KHÓA</button>
      </header>

      <main ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-8 max-w-4xl mx-auto w-full">
        <div className="space-y-2">
          {state.messages.map((msg, idx) => (
            <ChatMessage key={idx} message={msg} />
          ))}
          {state.isLoading && (
            <div className="flex justify-start mb-6">
              <div className="bg-neutral-900/50 px-4 py-2 rounded-xl flex gap-1 items-center">
                <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-bounce"></div>
                <span className="text-[10px] ml-2 text-neutral-500 uppercase">Gia Lạc đang lấn tới...</span>
              </div>
            </div>
          )}
        </div>
      </main>

      <ChatInput onSendMessage={handleSendMessage} disabled={state.isLoading} />
    </div>
  );
};

export default App;
