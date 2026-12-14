(function(){
  'use strict';
  var CFG={"store_id":511739043,"store_url":"https://mine.sa","live":true,"price_lock":false,"products":{"330":{"id":844153133,"cartons":12},"200":{"id":1718768690,"cartons":12}},"order_page":"/order/","limited":{"water":null,"tee":null,"cap":null,"mug":null},"reviews":false,"sdk":"https://cdn.salla.network/js/twilight/latest/twilight.js","api":"https://api.salla.dev/store/v1/","price":199},TX={"en":{"ml":"ml","detail":"{n} bottles a carton","fewer":"12 fewer cartons","more":"12 more cartons","empty":"your cart is empty.","shop":"order now","wait":"one moment\u2026","fail":"couldn't reach the store. please try again.","max":"that's all we have for now.","soon":"coming soon","out":"sold out","not_yet":"not on sale yet.","stars":"{n} out of 5","rv_signin":"reviews come from orders. <a href=\"/mine-preview/client-v2-fixed/account/\">sign in with your number</a> first.","rv_noorder":"you can review us once your first order arrives.","bad_phone":"enter a valid mobile number","bad_code":"that code didn't work. try again.","load_fail":"couldn't load your orders. please try again.","steps":["received","delivered"],"cancelled":"cancelled","returned":"returned","delivery":"delivery","tracking":"tracking number","total":"total","invoice":"details and invoice","pay":"complete payment","acc":{"brand":"mine.","per":"{n} bottles a carton","qty":"quantity","remove":"remove","steps":["received","delivered"],"ty_h":"thank you.","ty_hn":"thank you, {n}.","det":"order details","ord_no":"order number","date":"date","ship_to":"delivery address","delivery":"delivery","free":"free","payment":"payment","mobile":"mobile number","summary":"order summary","subtotal":"subtotal","total":"total","follow":"follow your order","back":"back to mine.","cart_h":"cart","checkout":"checkout","empty":"your cart is empty.","shop":"order now","in_h":"sign in.","in_sub":"your mobile number is all it takes.","send":"send code","code_h":"enter the code.","code_sub":"we sent it to","signin":"sign in","resend":"send again","change":"change number","new_h":"welcome.","new_sub":"tell us your name.","first":"first name","last":"last name","email":"email","opt":"optional","done":"done","hi":"hi, {n}.","hi0":"my account.","nav":["my orders","notifications","my details","sign out"],"orders_h":"my orders","placed":"order date","status":"status","view":"view order","none":"no orders yet.","order_h":"order","track":"track shipment","company":"delivery company","invoice":"invoice","again":"order again","rate_h":"how was it?","rate_l":"your review","rate_send":"send","star":"{} out of 5","rated":"thank you for your review.","details_h":"my details","save":"save","saved":"saved.","notes_h":"notifications","today":"today","earlier":"earlier","no_notes":"nothing new.","bad_phone":"enter a valid mobile number.","bad_code":"that code didn't work.","req":"required.","fail":"couldn't reach the store. please try again.","not_found":"we couldn't find this order.","settings_h":"settings","promo":"promotional messages","promo_d":"offers and news from mine., sent to you by message.","del_d":"your account and your data are deleted for good, order history included.","del_q":"delete your account?","del_w":"after that you lose your details, your order history and any wallet balance.","cancel":"cancel","del_code_h":"confirm deleting your account","del_code":"enter the code we sent to","del_ok":"confirm deletion","del_need":"enter the code.","via_email":"send it by email","via_mobile":"send it to my mobile","del_wait_h":"your account is set to be deleted","del_wait":"it will be deleted for good in {d}. you can change your mind before then.","del_wait0":"it will be deleted for good within 30 days. you can change your mind before then.","undo":"keep my account","can":"cancel order","can_q":"cancel this order?","can_sub":"tell us why. it helps us do better.","can_ok":"confirm cancellation","can_back":"go back","can_note":"the reason","inv_from":"from","inv_to":"to","print":"print","can_pick":"choose a reason.","can_write":"write the reason.","seller":"digital opportunities company, a limited liability company","cr_line":"commercial register 7054712869","del":"delete account","rate_form":"<form class=\"frate fx\" style=\"--i:6\" id=\"rate\" novalidate><h2 class=\"fh2\">how was it?</h2><fieldset class=\"fstars\"><legend class=\"sr\">how was it?</legend><label><input type=\"radio\" name=\"rating\" value=\"1\" aria-label=\"1 out of 5\"><svg viewBox=\"-1 -1 18 17\" aria-hidden=\"true\"><path d=\"M8 .9l2.16 4.62 5.06.62-3.73 3.48.97 5.01L8 12.16l-4.46 2.47.97-5.01L.78 6.14l5.06-.62z\"/></svg></label><label><input type=\"radio\" name=\"rating\" value=\"2\" aria-label=\"2 out of 5\"><svg viewBox=\"-1 -1 18 17\" aria-hidden=\"true\"><path d=\"M8 .9l2.16 4.62 5.06.62-3.73 3.48.97 5.01L8 12.16l-4.46 2.47.97-5.01L.78 6.14l5.06-.62z\"/></svg></label><label><input type=\"radio\" name=\"rating\" value=\"3\" aria-label=\"3 out of 5\"><svg viewBox=\"-1 -1 18 17\" aria-hidden=\"true\"><path d=\"M8 .9l2.16 4.62 5.06.62-3.73 3.48.97 5.01L8 12.16l-4.46 2.47.97-5.01L.78 6.14l5.06-.62z\"/></svg></label><label><input type=\"radio\" name=\"rating\" value=\"4\" aria-label=\"4 out of 5\"><svg viewBox=\"-1 -1 18 17\" aria-hidden=\"true\"><path d=\"M8 .9l2.16 4.62 5.06.62-3.73 3.48.97 5.01L8 12.16l-4.46 2.47.97-5.01L.78 6.14l5.06-.62z\"/></svg></label><label><input type=\"radio\" name=\"rating\" value=\"5\" aria-label=\"5 out of 5\"><svg viewBox=\"-1 -1 18 17\" aria-hidden=\"true\"><path d=\"M8 .9l2.16 4.62 5.06.62-3.73 3.48.97 5.01L8 12.16l-4.46 2.47.97-5.01L.78 6.14l5.06-.62z\"/></svg></label></fieldset><label class=\"ff-f\"><span>your review</span><textarea name=\"comment\" rows=\"3\" maxlength=\"500\"></textarea></label><button class=\"fb\" type=\"submit\">send</button><p class=\"ferr fmsg\" role=\"alert\"></p></form>"},"demo":{"user":{"first_name":"Noura","last_name":"Alotaibi","email":"noura@example.com","phone":{"code":"+966","number":"501234567"}},"orders":[{"id":218734591,"reference_id":"218734591","date":"2026-11-12 16:10","status":{"slug":"under_review","name":"received"},"total":{"amount":199,"currency":"SAR"},"items":[{"product_id":"__330__","quantity":1,"total":199}],"amounts":{"sub_total":199,"shipping_cost":0,"total":199},"payment_method":"Apple Pay","customer":{"mobile":"+966 50 123 4567"},"shipping":{"address":"anas bin malik street, al malqa, riyadh 13524","company":{"name":"SMSA"},"tracking_number":"290018765432","tracking_link":"#"},"urls":{"customer":"#"},"ratings":[],"can_cancel":true,"cancellation_reasons":[{"id":1,"name":"changed my mind","slug":"changed_mind","sort":0},{"id":2,"name":"ordered by mistake","slug":"mistake","sort":1},{"id":3,"name":"i want to change the order","slug":"edit","sort":2},{"id":4,"name":"another reason","slug":"other","sort":3}]},{"id":217992050,"reference_id":"217992050","date":"2026-10-28 11:02","status":{"slug":"delivered","name":"delivered"},"total":{"amount":199,"currency":"SAR"},"items":[{"product_id":"__330__","quantity":1,"total":199}],"amounts":{"sub_total":199,"shipping_cost":0,"total":199},"payment_method":"Apple Pay","customer":{"mobile":"+966 50 123 4567"},"shipping":{"address":"anas bin malik street, al malqa, riyadh 13524","company":{"name":"SMSA"},"tracking_number":"290018765432","tracking_link":"#"},"urls":{"customer":"#"},"ratings":[],"can_cancel":false,"cancellation_reasons":[{"id":1,"name":"changed my mind","slug":"changed_mind","sort":0},{"id":2,"name":"ordered by mistake","slug":"mistake","sort":1},{"id":3,"name":"i want to change the order","slug":"edit","sort":2},{"id":4,"name":"another reason","slug":"other","sort":3}]},{"id":217430118,"reference_id":"217430118","date":"2026-10-09 19:41","status":{"slug":"canceled","name":"cancelled"},"total":{"amount":199,"currency":"SAR"},"items":[{"product_id":"__330__","quantity":1,"total":199}],"amounts":{"sub_total":199,"shipping_cost":0,"total":199},"payment_method":"Apple Pay","customer":{"mobile":"+966 50 123 4567"},"shipping":{"address":"anas bin malik street, al malqa, riyadh 13524","company":{"name":"SMSA"},"tracking_number":"290018765432","tracking_link":"#"},"urls":{"customer":"#"},"ratings":[],"can_cancel":false,"cancellation_reasons":[{"id":1,"name":"changed my mind","slug":"changed_mind","sort":0},{"id":2,"name":"ordered by mistake","slug":"mistake","sort":1},{"id":3,"name":"i want to change the order","slug":"edit","sort":2},{"id":4,"name":"another reason","slug":"other","sort":3}]}],"notes":[{"id":0,"message":"we received order #218734591.","hours":2,"is_read":0,"order_id":218734591},{"id":1,"message":"order #217992050 was delivered.","hours":340,"is_read":1,"order_id":217992050}]}},"ar":{"ml":"\u0645\u0644","detail":"{n} \u0639\u0644\u0628\u0629 \u0641\u064a \u0643\u0644 \u0643\u0631\u062a\u0648\u0646","fewer":"\u0623\u0642\u0644 \u0628\u0640\u0661\u0662 \u0643\u0631\u062a\u0648\u0646","more":"\u0623\u0643\u062b\u0631 \u0628\u0640\u0661\u0662 \u0643\u0631\u062a\u0648\u0646","empty":"\u0633\u0644\u062a\u0643 \u0641\u0627\u0631\u063a\u0629.","shop":"\u0627\u0637\u0644\u0628 \u0627\u0644\u0622\u0646","wait":"\u0644\u062d\u0638\u0629\u2026","fail":"\u0645\u0627 \u0642\u062f\u0631\u0646\u0627 \u0646\u0648\u0635\u0644 \u0644\u0644\u0645\u062a\u062c\u0631. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u062b\u0627\u0646\u064a\u0629.","max":"\u0647\u0630\u0627 \u0643\u0644 \u0627\u0644\u0644\u064a \u0639\u0646\u062f\u0646\u0627 \u062d\u0627\u0644\u064a\u064b\u0627.","soon":"\u0642\u0631\u064a\u0628\u064b\u0627","out":"\u0646\u0641\u062f\u062a \u0627\u0644\u0643\u0645\u064a\u0629","not_yet":"\u0645\u0627 \u0646\u0632\u0644 \u0644\u0644\u0628\u064a\u0639 \u0628\u0639\u062f.","stars":"{n} \u0645\u0646 \u0665","rv_signin":"\u0627\u0644\u062a\u0642\u064a\u064a\u0645 \u0644\u0623\u0635\u062d\u0627\u0628 \u0627\u0644\u0637\u0644\u0628\u0627\u062a. <a href=\"/mine-preview/client-v2-fixed/ar/account/\">\u0633\u062c\u0651\u0644 \u062f\u062e\u0648\u0644\u0643 \u0628\u0631\u0642\u0645\u0643</a> \u0623\u0648\u0644.","rv_noorder":"\u062a\u0642\u062f\u0631 \u062a\u0642\u064a\u0651\u0645\u0646\u0627 \u0628\u0639\u062f \u0645\u0627 \u064a\u0648\u0635\u0644\u0643 \u0623\u0648\u0644 \u0637\u0644\u0628.","bad_phone":"\u0623\u062f\u062e\u0644 \u0631\u0642\u0645 \u062c\u0648\u0627\u0644 \u0635\u062d\u064a\u062d","bad_code":"\u0627\u0644\u0631\u0645\u0632 \u063a\u064a\u0631 \u0635\u062d\u064a\u062d. \u062c\u0631\u0651\u0628 \u0645\u0631\u0629 \u062b\u0627\u0646\u064a\u0629.","load_fail":"\u0645\u0627 \u0642\u062f\u0631\u0646\u0627 \u0646\u062c\u064a\u0628 \u0637\u0644\u0628\u0627\u062a\u0643. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u062b\u0627\u0646\u064a\u0629.","steps":["\u0627\u0633\u062a\u0644\u0645\u0646\u0627\u0647","\u0648\u0635\u0644\u0643"],"cancelled":"\u0645\u0644\u063a\u064a","returned":"\u0645\u0633\u062a\u0631\u062c\u0639","delivery":"\u0627\u0644\u062a\u0648\u0635\u064a\u0644","tracking":"\u0631\u0642\u0645 \u0627\u0644\u0634\u062d\u0646\u0629","total":"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a","invoice":"\u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644 \u0648\u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629","pay":"\u0623\u0643\u0645\u0644 \u0627\u0644\u062f\u0641\u0639","acc":{"brand":"\u0645\u0627\u064a\u0646","per":"{n} \u0639\u0644\u0628\u0629 \u0641\u064a \u0643\u0644 \u0643\u0631\u062a\u0648\u0646","qty":"\u0627\u0644\u0643\u0645\u064a\u0629","remove":"\u0627\u062d\u0630\u0641","steps":["\u0627\u0633\u062a\u0644\u0645\u0646\u0627\u0647","\u0648\u0635\u0644\u0643"],"ty_h":"\u0634\u0643\u0631\u064b\u0627.","ty_hn":"\u0634\u0643\u0631\u064b\u0627\u060c {n}.","det":"\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0637\u0644\u0628","ord_no":"\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628","date":"\u0627\u0644\u062a\u0627\u0631\u064a\u062e","ship_to":"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062a\u0648\u0635\u064a\u0644","delivery":"\u0627\u0644\u062a\u0648\u0635\u064a\u0644","free":"\u0645\u062c\u0627\u0646\u064a","payment":"\u0627\u0644\u062f\u0641\u0639","mobile":"\u0631\u0642\u0645 \u0627\u0644\u062c\u0648\u0627\u0644","summary":"\u0645\u0644\u062e\u0635 \u0627\u0644\u0637\u0644\u0628","subtotal":"\u0627\u0644\u0645\u062c\u0645\u0648\u0639","total":"\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a","follow":"\u062a\u0627\u0628\u0639 \u0637\u0644\u0628\u0643","back":"\u0631\u062c\u0648\u0639 \u0644\u0645\u0627\u064a\u0646","cart_h":"\u0627\u0644\u0633\u0644\u0629","checkout":"\u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628","empty":"\u0633\u0644\u062a\u0643 \u0641\u0627\u0636\u064a\u0629.","shop":"\u0627\u0637\u0644\u0628 \u0627\u0644\u0622\u0646","in_h":"\u0633\u062c\u0651\u0644 \u062f\u062e\u0648\u0644\u0643.","in_sub":"\u0628\u0633 \u0631\u0642\u0645 \u062c\u0648\u0627\u0644\u0643.","send":"\u0623\u0631\u0633\u0644 \u0627\u0644\u0631\u0645\u0632","code_h":"\u0627\u0643\u062a\u0628 \u0627\u0644\u0631\u0645\u0632.","code_sub":"\u0623\u0631\u0633\u0644\u0646\u0627\u0647 \u0644\u0640","signin":"\u062f\u062e\u0648\u0644","resend":"\u0623\u0631\u0633\u0644 \u0645\u0631\u0629 \u062b\u0627\u0646\u064a\u0629","change":"\u063a\u064a\u0651\u0631 \u0627\u0644\u0631\u0642\u0645","new_h":"\u062d\u064a\u0627\u0643.","new_sub":"\u0639\u0631\u0651\u0641\u0646\u0627 \u0639\u0644\u064a\u0643.","first":"\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644","last":"\u0627\u0633\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629","email":"\u0627\u0644\u0628\u0631\u064a\u062f","opt":"\u0627\u062e\u062a\u064a\u0627\u0631\u064a","done":"\u062a\u0645","hi":"\u0623\u0647\u0644\u064b\u0627\u060c {n}.","hi0":"\u062d\u0633\u0627\u0628\u064a.","nav":["\u0637\u0644\u0628\u0627\u062a\u064a","\u0627\u0644\u062a\u0646\u0628\u064a\u0647\u0627\u062a","\u0628\u064a\u0627\u0646\u0627\u062a\u064a","\u062a\u0633\u062c\u064a\u0644 \u062e\u0631\u0648\u062c"],"orders_h":"\u0637\u0644\u0628\u0627\u062a\u064a","placed":"\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u0637\u0644\u0628","status":"\u0627\u0644\u062d\u0627\u0644\u0629","view":"\u0639\u0631\u0636 \u0627\u0644\u0637\u0644\u0628","none":"\u0645\u0627 \u0639\u0646\u062f\u0643 \u0637\u0644\u0628\u0627\u062a \u0644\u0644\u062d\u064a\u0646.","order_h":"\u0637\u0644\u0628","track":"\u062a\u062a\u0628\u0651\u0639 \u0627\u0644\u0634\u062d\u0646\u0629","company":"\u0634\u0631\u0643\u0629 \u0627\u0644\u0634\u062d\u0646","invoice":"\u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629","again":"\u0627\u0637\u0644\u0628 \u0646\u0641\u0633 \u0627\u0644\u0637\u0644\u0628","rate_h":"\u0648\u0634 \u0631\u0623\u064a\u0643\u061f","rate_l":"\u0631\u0623\u064a\u0643","rate_send":"\u0623\u0631\u0633\u0644","star":"{} \u0645\u0646 \u0665","rated":"\u0634\u0643\u0631\u064b\u0627 \u0639\u0644\u0649 \u0631\u0623\u064a\u0643.","details_h":"\u0628\u064a\u0627\u0646\u0627\u062a\u064a","save":"\u062d\u0641\u0638","saved":"\u062a\u0645 \u0627\u0644\u062d\u0641\u0638.","notes_h":"\u0627\u0644\u062a\u0646\u0628\u064a\u0647\u0627\u062a","today":"\u0627\u0644\u064a\u0648\u0645","earlier":"\u0642\u0628\u0644","no_notes":"\u0645\u0627 \u0641\u064a\u0647 \u062c\u062f\u064a\u062f.","bad_phone":"\u0627\u0643\u062a\u0628 \u0631\u0642\u0645 \u062c\u0648\u0627\u0644 \u0635\u062d\u064a\u062d.","bad_code":"\u0627\u0644\u0631\u0645\u0632 \u063a\u064a\u0631 \u0635\u062d\u064a\u062d.","req":"\u0645\u0637\u0644\u0648\u0628.","fail":"\u0645\u0627 \u0642\u062f\u0631\u0646\u0627 \u0646\u0648\u0635\u0644 \u0644\u0644\u0645\u062a\u062c\u0631. \u062d\u0627\u0648\u0644 \u0645\u0631\u0629 \u062b\u0627\u0646\u064a\u0629.","not_found":"\u0645\u0627 \u0644\u0642\u064a\u0646\u0627 \u0647\u0627\u0644\u0637\u0644\u0628.","settings_h":"\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a","promo":"\u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u062a\u0631\u0648\u064a\u062c\u064a\u0629","promo_d":"\u0639\u0631\u0648\u0636 \u0645\u0627\u064a\u0646 \u0648\u062c\u062f\u064a\u062f\u0647\u0627 \u062a\u0648\u0635\u0644\u0643 \u0628\u0631\u0633\u0627\u0644\u0629.","del_d":"\u064a\u0646\u062d\u0630\u0641 \u062d\u0633\u0627\u0628\u0643 \u0648\u0628\u064a\u0627\u0646\u0627\u062a\u0643 \u0646\u0647\u0627\u0626\u064a\u064b\u0627\u060c \u0648\u0645\u0639\u0647\u0627 \u0633\u062c\u0644 \u0637\u0644\u0628\u0627\u062a\u0643.","del_q":"\u062a\u0628\u064a \u062a\u062d\u0630\u0641 \u062d\u0633\u0627\u0628\u0643\u061f","del_w":"\u0628\u0639\u062f \u0627\u0644\u062d\u0630\u0641 \u0645\u0627 \u062a\u0631\u062c\u0639 \u0644\u0643 \u0628\u064a\u0627\u0646\u0627\u062a\u0643 \u0648\u0644\u0627 \u0633\u062c\u0644 \u0637\u0644\u0628\u0627\u062a\u0643 \u0648\u0644\u0627 \u0631\u0635\u064a\u062f \u0645\u062d\u0641\u0638\u062a\u0643.","cancel":"\u0625\u0644\u063a\u0627\u0621","del_code_h":"\u062a\u0623\u0643\u064a\u062f \u062d\u0630\u0641 \u0627\u0644\u062d\u0633\u0627\u0628","del_code":"\u0627\u0643\u062a\u0628 \u0627\u0644\u0631\u0645\u0632 \u0627\u0644\u0644\u064a \u0623\u0631\u0633\u0644\u0646\u0627\u0647 \u0644\u0640","del_ok":"\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u062d\u0630\u0641","del_need":"\u0627\u0643\u062a\u0628 \u0627\u0644\u0631\u0645\u0632.","via_email":"\u0623\u0631\u0633\u0644\u0647 \u0639\u0644\u0649 \u0627\u0644\u0628\u0631\u064a\u062f","via_mobile":"\u0623\u0631\u0633\u0644\u0647 \u0639\u0644\u0649 \u0627\u0644\u062c\u0648\u0627\u0644","del_wait_h":"\u062d\u0633\u0627\u0628\u0643 \u0628\u064a\u0646\u062d\u0630\u0641","del_wait":"\u0628\u064a\u0646\u062d\u0630\u0641 \u0646\u0647\u0627\u0626\u064a\u064b\u0627 \u0628\u0639\u062f {d}. \u062a\u0642\u062f\u0631 \u062a\u062a\u0631\u0627\u062c\u0639 \u0642\u0628\u0644\u0647\u0627.","del_wait0":"\u0628\u064a\u0646\u062d\u0630\u0641 \u0646\u0647\u0627\u0626\u064a\u064b\u0627 \u062e\u0644\u0627\u0644 \u0663\u0660 \u064a\u0648\u0645\u064b\u0627. \u062a\u0642\u062f\u0631 \u062a\u062a\u0631\u0627\u062c\u0639 \u0642\u0628\u0644\u0647\u0627.","undo":"\u062a\u0631\u0627\u062c\u0639 \u0639\u0646 \u0627\u0644\u062d\u0630\u0641","can":"\u0625\u0644\u063a\u0627\u0621 \u0627\u0644\u0637\u0644\u0628","can_q":"\u062a\u0628\u064a \u062a\u0644\u063a\u064a \u0627\u0644\u0637\u0644\u0628\u061f","can_sub":"\u0642\u0644 \u0644\u0646\u0627 \u0627\u0644\u0633\u0628\u0628\u060c \u064a\u0633\u0627\u0639\u062f\u0646\u0627 \u0646\u062a\u062d\u0633\u0651\u0646.","can_ok":"\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u0625\u0644\u063a\u0627\u0621","can_back":"\u062a\u0631\u0627\u062c\u0639","can_note":"\u0627\u0644\u0633\u0628\u0628","inv_from":"\u0645\u0646","inv_to":"\u0625\u0644\u0649","print":"\u0637\u0628\u0627\u0639\u0629","can_pick":"\u0627\u062e\u062a\u0631 \u0627\u0644\u0633\u0628\u0628.","can_write":"\u0627\u0643\u062a\u0628 \u0627\u0644\u0633\u0628\u0628.","seller":"\u0634\u0631\u0643\u0629 \u062f\u064a\u062c\u064a\u062a\u0627\u0644 \u0623\u0648\u0628\u0648\u0631\u062a\u0648\u0646\u064a\u062a\u064a\u0632\u060c \u0634\u0631\u0643\u0629 \u0630\u0627\u062a \u0645\u0633\u0624\u0648\u0644\u064a\u0629 \u0645\u062d\u062f\u0648\u062f\u0629","cr_line":"\u0627\u0644\u0633\u062c\u0644 \u0627\u0644\u062a\u062c\u0627\u0631\u064a \u0667\u0660\u0665\u0664\u0667\u0661\u0662\u0668\u0666\u0669","del":"\u062d\u0630\u0641 \u0627\u0644\u062d\u0633\u0627\u0628","rate_form":"<form class=\"frate fx\" style=\"--i:6\" id=\"rate\" novalidate><h2 class=\"fh2\">\u0648\u0634 \u0631\u0623\u064a\u0643\u061f</h2><fieldset class=\"fstars\"><legend class=\"sr\">\u0648\u0634 \u0631\u0623\u064a\u0643\u061f</legend><label><input type=\"radio\" name=\"rating\" value=\"1\" aria-label=\"1 \u0645\u0646 \u0665\"><svg viewBox=\"-1 -1 18 17\" aria-hidden=\"true\"><path d=\"M8 .9l2.16 4.62 5.06.62-3.73 3.48.97 5.01L8 12.16l-4.46 2.47.97-5.01L.78 6.14l5.06-.62z\"/></svg></label><label><input type=\"radio\" name=\"rating\" value=\"2\" aria-label=\"2 \u0645\u0646 \u0665\"><svg viewBox=\"-1 -1 18 17\" aria-hidden=\"true\"><path d=\"M8 .9l2.16 4.62 5.06.62-3.73 3.48.97 5.01L8 12.16l-4.46 2.47.97-5.01L.78 6.14l5.06-.62z\"/></svg></label><label><input type=\"radio\" name=\"rating\" value=\"3\" aria-label=\"3 \u0645\u0646 \u0665\"><svg viewBox=\"-1 -1 18 17\" aria-hidden=\"true\"><path d=\"M8 .9l2.16 4.62 5.06.62-3.73 3.48.97 5.01L8 12.16l-4.46 2.47.97-5.01L.78 6.14l5.06-.62z\"/></svg></label><label><input type=\"radio\" name=\"rating\" value=\"4\" aria-label=\"4 \u0645\u0646 \u0665\"><svg viewBox=\"-1 -1 18 17\" aria-hidden=\"true\"><path d=\"M8 .9l2.16 4.62 5.06.62-3.73 3.48.97 5.01L8 12.16l-4.46 2.47.97-5.01L.78 6.14l5.06-.62z\"/></svg></label><label><input type=\"radio\" name=\"rating\" value=\"5\" aria-label=\"5 \u0645\u0646 \u0665\"><svg viewBox=\"-1 -1 18 17\" aria-hidden=\"true\"><path d=\"M8 .9l2.16 4.62 5.06.62-3.73 3.48.97 5.01L8 12.16l-4.46 2.47.97-5.01L.78 6.14l5.06-.62z\"/></svg></label></fieldset><label class=\"ff-f\"><span>\u0631\u0623\u064a\u0643</span><textarea name=\"comment\" rows=\"3\" maxlength=\"500\"></textarea></label><button class=\"fb\" type=\"submit\">\u0623\u0631\u0633\u0644</button><p class=\"ferr fmsg\" role=\"alert\"></p></form>"},"demo":{"user":{"first_name":"\u0646\u0648\u0631\u0629","last_name":"\u0627\u0644\u0639\u062a\u064a\u0628\u064a","email":"noura@example.com","phone":{"code":"+966","number":"501234567"}},"orders":[{"id":218734591,"reference_id":"218734591","date":"2026-11-12 16:10","status":{"slug":"under_review","name":"\u0627\u0633\u062a\u0644\u0645\u0646\u0627\u0647"},"total":{"amount":199,"currency":"SAR"},"items":[{"product_id":"__330__","quantity":1,"total":199}],"amounts":{"sub_total":199,"shipping_cost":0,"total":199},"payment_method":"Apple Pay","customer":{"mobile":"+966 50 123 4567"},"shipping":{"address":"\u0634\u0627\u0631\u0639 \u0623\u0646\u0633 \u0628\u0646 \u0645\u0627\u0644\u0643\u060c \u062d\u064a \u0627\u0644\u0645\u0644\u0642\u0627\u060c \u0627\u0644\u0631\u064a\u0627\u0636 \u0661\u0663\u0665\u0662\u0664","company":{"name":"\u0633\u0645\u0633\u0627"},"tracking_number":"290018765432","tracking_link":"#"},"urls":{"customer":"#"},"ratings":[],"can_cancel":true,"cancellation_reasons":[{"id":1,"name":"\u063a\u064a\u0651\u0631\u062a \u0631\u0623\u064a\u064a","slug":"changed_mind","sort":0},{"id":2,"name":"\u0637\u0644\u0628\u062a \u0628\u0627\u0644\u063a\u0644\u0637","slug":"mistake","sort":1},{"id":3,"name":"\u0623\u0628\u064a \u0623\u0639\u062f\u0651\u0644 \u0627\u0644\u0637\u0644\u0628","slug":"edit","sort":2},{"id":4,"name":"\u0633\u0628\u0628 \u062b\u0627\u0646\u064a","slug":"other","sort":3}]},{"id":217992050,"reference_id":"217992050","date":"2026-10-28 11:02","status":{"slug":"delivered","name":"\u062a\u0645 \u0627\u0644\u062a\u0648\u0635\u064a\u0644"},"total":{"amount":199,"currency":"SAR"},"items":[{"product_id":"__330__","quantity":1,"total":199}],"amounts":{"sub_total":199,"shipping_cost":0,"total":199},"payment_method":"Apple Pay","customer":{"mobile":"+966 50 123 4567"},"shipping":{"address":"\u0634\u0627\u0631\u0639 \u0623\u0646\u0633 \u0628\u0646 \u0645\u0627\u0644\u0643\u060c \u062d\u064a \u0627\u0644\u0645\u0644\u0642\u0627\u060c \u0627\u0644\u0631\u064a\u0627\u0636 \u0661\u0663\u0665\u0662\u0664","company":{"name":"\u0633\u0645\u0633\u0627"},"tracking_number":"290018765432","tracking_link":"#"},"urls":{"customer":"#"},"ratings":[],"can_cancel":false,"cancellation_reasons":[{"id":1,"name":"\u063a\u064a\u0651\u0631\u062a \u0631\u0623\u064a\u064a","slug":"changed_mind","sort":0},{"id":2,"name":"\u0637\u0644\u0628\u062a \u0628\u0627\u0644\u063a\u0644\u0637","slug":"mistake","sort":1},{"id":3,"name":"\u0623\u0628\u064a \u0623\u0639\u062f\u0651\u0644 \u0627\u0644\u0637\u0644\u0628","slug":"edit","sort":2},{"id":4,"name":"\u0633\u0628\u0628 \u062b\u0627\u0646\u064a","slug":"other","sort":3}]},{"id":217430118,"reference_id":"217430118","date":"2026-10-09 19:41","status":{"slug":"canceled","name":"\u0645\u0644\u063a\u064a"},"total":{"amount":199,"currency":"SAR"},"items":[{"product_id":"__330__","quantity":1,"total":199}],"amounts":{"sub_total":199,"shipping_cost":0,"total":199},"payment_method":"Apple Pay","customer":{"mobile":"+966 50 123 4567"},"shipping":{"address":"\u0634\u0627\u0631\u0639 \u0623\u0646\u0633 \u0628\u0646 \u0645\u0627\u0644\u0643\u060c \u062d\u064a \u0627\u0644\u0645\u0644\u0642\u0627\u060c \u0627\u0644\u0631\u064a\u0627\u0636 \u0661\u0663\u0665\u0662\u0664","company":{"name":"\u0633\u0645\u0633\u0627"},"tracking_number":"290018765432","tracking_link":"#"},"urls":{"customer":"#"},"ratings":[],"can_cancel":false,"cancellation_reasons":[{"id":1,"name":"\u063a\u064a\u0651\u0631\u062a \u0631\u0623\u064a\u064a","slug":"changed_mind","sort":0},{"id":2,"name":"\u0637\u0644\u0628\u062a \u0628\u0627\u0644\u063a\u0644\u0637","slug":"mistake","sort":1},{"id":3,"name":"\u0623\u0628\u064a \u0623\u0639\u062f\u0651\u0644 \u0627\u0644\u0637\u0644\u0628","slug":"edit","sort":2},{"id":4,"name":"\u0633\u0628\u0628 \u062b\u0627\u0646\u064a","slug":"other","sort":3}]}],"notes":[{"id":0,"message":"\u0648\u0635\u0644\u0646\u0627 \u0637\u0644\u0628\u0643 #218734591.","hours":2,"is_read":0,"order_id":218734591},{"id":1,"message":"\u0648\u0635\u0644\u0643 \u0637\u0644\u0628\u0643 #217992050.","hours":340,"is_read":1,"order_id":217992050}]}}};
  var D=document,root=D.documentElement,lang=root.lang==='ar'?'ar':'en',L=TX[lang];
  var DIG='\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  var PER={'330':40,'200':48},SIZES=['330','200'];
  var TW=lang==='ar'?['/mine-preview/client-v2-fixed/assets/carton-4x5-ar.jpg','/mine-preview/client-v2-fixed/assets/carton-4x5-ar-d.jpg']:['/mine-preview/client-v2-fixed/assets/carton-4x5.jpg','/mine-preview/client-v2-fixed/assets/carton-4x5-d.jpg'];
  function $(id){return D.getElementById(id);}
  function $$(s,c){return [].slice.call((c||D).querySelectorAll(s));}
  function num(s){s=String(s);return lang==='ar'?s.replace(/[0-9]/g,function(d){return DIG.charAt(+d);}).replace(/\./g,'\u066b').replace(/,/g,'\u066c'):s;}
  function latin(s){return String(s||'').replace(/[\u0660-\u0669]/g,function(d){return String(d.charCodeAt(0)-1632);}).replace(/[\u06f0-\u06f9]/g,function(d){return String(d.charCodeAt(0)-1776);});}
  function fmt(n){return num(Number(n||0).toLocaleString('en-US',{maximumFractionDigits:2}));}
  function money(n){return '<span class="price"><span>'+fmt(n)+'</span><svg class="sar" viewBox="0 0 1124.14 1256.39" role="img" aria-label="SAR"><use href="#sar"/></svg></span>';}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function arCount(n,one,two,few,many){var r=n%100;if(n===1)return one;if(n===2)return two;if(r===0||r===1||r===2)return one;if(r>=3&&r<=10)return few;return many;}
  function cartons(n){return lang==='ar'?num(n)+' '+arCount(n,'\u0643\u0631\u062a\u0648\u0646','\u0643\u0631\u062a\u0648\u0646\u0627\u0646','\u0643\u0631\u0627\u062a\u064a\u0646','\u0643\u0631\u062a\u0648\u0646\u064b\u0627'):num(n)+(n===1?' carton':' cartons');}
  function store(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}return null;}
  function noteOf(it){var n=it&&(it.notes!=null?it.notes:it.note);return n==null?'':String(n).trim();}
  function sizeOfProduct(pid,note){var hit=null;note=note==null?'':String(note).trim();
    for(var i=0;i<SIZES.length;i++){var p=CFG.products[SIZES[i]];if(!p||String(p.id)!==String(pid))continue;
      if(p.note&&note===p.note)return SIZES[i];if(hit===null)hit=SIZES[i];}
    return hit;}
  function sizeOf(it){return it?sizeOfProduct(pidOf(it),noteOf(it)):null;}
  function siteTotal(it,saved){var sz=sizeOf(it);return sz&&CFG.price?CFG.price*(+it.quantity||0):(saved!=null?saved:(+it.total||(+it.price||0)*(+it.quantity||0)));}
  function withNote(o,note){if(note)o.notes=note;return o;}

  var LIM=CFG.limited||{},LK=Object.keys(LIM);
  function limId(k){var v=LIM[k];return v&&typeof v==='object'?v.id:v;}
  var LIM_ON=LK.length>0&&LK.every(function(k){return !!limId(k);});
  function limKey(pid){for(var i=0;i<LK.length;i++){if(limId(LK[i])&&String(limId(LK[i]))===String(pid))return LK[i];}return null;}

  var sdk=null;window.MINE_SALLA_READY=function(){return ready();};
  function seed(){var sc=null;try{sc=JSON.parse(localStorage.getItem('cart')||'null');}catch(e){}
    if(sc&&sc.id&&String(sc.store_id)===String(CFG.store_id))return Promise.resolve();
    return fetch(CFG.api+'cart/latest',{headers:{'Store-Identifier':String(CFG.store_id),'Accept':'application/json'}}).then(function(r){return r.text();})
      .then(function(t){var m=t.match(/"cart":\{"id":"?(\d+)/);if(m)localStorage.setItem('cart',JSON.stringify({id:m[1],store_id:CFG.store_id,user_id:null}));}).catch(function(){});}
  function ready(){
    if(sdk)return sdk;
    sdk=seed().then(function(){return new Promise(function(ok,bad){
      var s=D.createElement('script');s.src=CFG.sdk;s.async=true;s.onerror=function(){sdk=null;bad(new Error('sdk'));};
      s.onload=function(){var n=0;(function wait(){
        if(window.salla&&window.salla.init){
          try{
            var gid=null;try{var sc=JSON.parse(localStorage.getItem('cart')||'null');if(sc&&String(sc.store_id)===String(CFG.store_id))gid=sc.user_id||null;}catch(e){}
            salla.init({debug:false,language_code:lang,store:{id:CFG.store_id,url:CFG.store_url},user:{id:gid,type:'guest'}});
            if(salla.notify&&salla.notify.setNotifier)salla.notify.setNotifier(function(){});
          }catch(e){}
          Promise.race([salla.onReady(),new Promise(function(r){setTimeout(r,8000);})]).then(function(){ok(window.salla);});
        }else if(++n<100)setTimeout(wait,60);else{sdk=null;bad(new Error('sdk'));}
      })();};
      D.head.appendChild(s);
    });});
    return sdk;
  }
  function quiet(f){return salla.api&&salla.api.withoutNotifier?salla.api.withoutNotifier(f):f();}
  function orderItems(cart){var its=(cart&&cart.items)||[],out=[];for(var i=0;i<its.length;i++){var sz=sizeOf(its[i]),q=+its[i].quantity||0;if(!sz)return null;if(q>0)out.push({size:sz,qty:q});}return out.length?out:null;}
  function toOrder(items){try{sessionStorage.setItem('mine.order',JSON.stringify(items));}catch(e){}location.href=(lang==='ar'?'/mine-preview/client-v2-fixed/ar':'/mine-preview/client-v2-fixed')+CFG.order_page;}
  function warn(e){if(window.console)console.warn('mine/salla:',e&&e.message||e);}
  function checkoutUrl(){
    return ready().then(function(){return quiet(function(){return salla.api.cart.getCurrentCartId(false);});})
      .then(function(id){return quiet(function(){return salla.api.cart.status(id);});})
      .then(function(r){var ns=r.data&&r.data.next_step||{};
        var url=ns.to==='checkout'&&ns.url?ns.url:CFG.store_url.replace(/\/$/,'')+'/mine-preview/client-v2-fixed/cart';
        try{if(salla.helpers&&salla.helpers.hasApplePay&&salla.helpers.hasApplePay())url+=(url.indexOf('?')<0?'?':'&')+'has_apple_pay=true';}catch(e){}
        return url;});
  }

  if(CFG.live){
  var lines=$('lines'),totalEl=$('total'),countEl=$('cart-count'),checkout=$('checkout'),msg=$('dr-msg');
  var CART=null,busy=false,MAXQ={};
  try{localStorage.removeItem('mine.cart.v3');}catch(e){}
  function setCount(n){if(!countEl)return;countEl.textContent=num(n);countEl.hidden=!n;store('mine.salla.n',n?String(n):null);}
  var cached=+store('mine.salla.n')||0;setCount(cached);
  if(checkout)checkout.disabled=!cached;
  function say(t){if(msg)msg.textContent=t||'';}
  function loading(on){if(lines)lines.classList.toggle('ld',!!on);}
  function itemCartons(it){var sz=sizeOf(it),p=sz&&CFG.products[sz];return (p?p.cartons:1)*(+it.quantity||0);}
  function render(cart){
    CART=cart;var items=(cart&&cart.items)||[],n=0,html='';
    items.forEach(function(it){
      var sz=sizeOf(it),lk=!sz&&limKey(it.product_id),c=itemCartons(it);n+=c;
      var title=sz?cartons(c)+(lang==='ar'?'\u060c ':' \u00b7 ')+num(sz)+' '+L.ml:esc(it.product_name||it.name);
      var max=lk?1:(MAXQ[sz]||0),q=+it.quantity||0;
      var pic=lk&&it.product_image?'<img src="'+esc(it.product_image)+'" alt="">':'<img class="td" src="'+TW[1]+'" alt=""><img class="tl" src="'+TW[0]+'" alt="">';
      html+='<div class="line"><div class="li-img">'+pic+'</div><div><h4>'+title+'</h4>'+
        (sz?'<p class="small">'+L.detail.replace('{n}',num(PER[sz])).replace('{ml}',num(sz))+'</p>':'')+
        '<div class="stepper"><button type="button" data-sq="-1" data-item="'+esc(it.id)+'" data-q0="'+q+'" aria-label="'+L.fewer+'">\u2212</button><output>'+num(c)+'</output><button type="button" data-sq="1" data-item="'+esc(it.id)+'" data-q0="'+q+'" aria-label="'+L.more+'"'+(max>0&&q>=max?' disabled':'')+'>+</button></div></div>'+
        money(siteTotal(it))+'</div>';
    });
    if(lines)lines.innerHTML=html||'<div class="empty"><span>'+L.empty+'</span><a class="pill sm" href="'+(lang==='ar'?'/mine-preview/client-v2-fixed/ar/':'/mine-preview/client-v2-fixed/')+'#order" data-close>'+L.shop+'</a></div>';
    if(totalEl)totalEl.innerHTML=money(items.reduce(function(a,it){return a+siteTotal(it);},0));
    var blocked=items.some(function(it){var sz=sizeOf(it);return sz?(STATE[sz]==='soon'||STATE[sz]==='out'):!limKey(it.product_id);});
    if(checkout)checkout.disabled=!n||blocked;
    say(blocked&&n?L.not_yet:'');
    setCount(n);loading(false);
  }
  function refresh(){return ready().then(function(){return quiet(function(){return salla.api.cart.details();});}).then(function(r){
      var c=r.data.cart,drop=(c.items||[]).filter(function(it){var sz=sizeOf(it);return sz?STATE[sz]==='soon':!limKey(it.product_id);});
      if(!drop.length)return c;
      return drop.reduce(function(pr,it){return pr.then(function(){return quiet(function(){return salla.cart.deleteItem(it.id);});}).then(function(x){c=x.data.cart;});},Promise.resolve()).then(function(){return c;});
    }).then(function(c){render(c);return c;});}
  var checked=null;function stocked(){return checked||(checked=stock());}
  function openDrawer(){var b=$('cart-open');if(b&&!D.body.classList.contains('cart-open'))b.click();}
  function failMsg(e){var d=e&&e.response&&e.response.data,f=d&&d.error&&d.error.fields;
    if(f&&f.quantity)return L.max;return L.fail;}

  function currentSize(){var b=D.querySelector('#sizes [aria-checked="true"]');return b&&b.dataset.ml||'330';}
  function buy(btn){
    var sz=btn.dataset.size||currentSize(),p=CFG.products[sz];
    if(!p||STATE[sz]==='out'||STATE[sz]==='soon')return;
    say('');loading(true);openDrawer();
    stocked().then(function(){if(STATE[sz]==='soon'||STATE[sz]==='out'){var e=new Error('nosale');e.nosale=1;throw e;}}).then(function(){return quiet(function(){return salla.api.cart.details();});}).then(function(r){
      var c=r.data.cart,has=(c.items||[]).some(function(it){return sizeOf(it)===sz;});
      if(has)return c;
      return quiet(function(){return salla.cart.addItem(withNote({id:p.id,quantity:1},p.note));}).then(function(a){return a.data.cart;});
    }).then(function(c){render(c);})
      .catch(function(e){loading(false);if(e&&e.nosale){refresh().catch(function(){});}else say(failMsg(e));});
  }
  function step(b){
    if(busy)return;busy=true;var id=b.dataset.item,q=(+b.dataset.q0||0)+(+b.dataset.sq);say('');loading(true);
    ready().then(function(){return q>0?quiet(function(){var it=CART&&(CART.items||[]).filter(function(x){return String(x.id)===String(id);})[0];return salla.cart.updateItem(withNote({id:id,quantity:q},noteOf(it)));}):quiet(function(){return salla.cart.deleteItem(id);});})
      .then(function(r){render(r.data.cart);})
      .catch(function(e){loading(false);say(failMsg(e));})
      .then(function(){busy=false;});
  }
  function pay(){
    if(!checkout||checkout.disabled||busy)return;var oi=CFG.order_page&&orderItems(CART);if(oi){toOrder(oi);return;}busy=true;say('');
    var label=checkout.innerHTML;checkout.textContent=L.wait;checkout.setAttribute('aria-busy','true');
    var done=function(){busy=false;checkout.innerHTML=label;checkout.removeAttribute('aria-busy');};
    checkoutUrl().then(function(url){location.href=url;setTimeout(done,4000);})
      .catch(function(e){done();say(failMsg(e));});
  }
  D.addEventListener('click',function(e){
    var t=e.target;if(!t.closest)return;
    var b=t.closest('[data-buy],[data-add]');
    if(b){e.preventDefault();e.stopImmediatePropagation();if(b.getAttribute('aria-disabled')==='true')return;
      if(CFG.order_page&&b.classList.contains('pd-buy')){toOrder([{size:b.dataset.size||currentSize(),qty:Math.max(1,+b.dataset.qty||1)}]);return;}
      buy(b);return;}
    var s=t.closest('[data-sq]');if(s&&lines&&lines.contains(s)){e.preventDefault();e.stopImmediatePropagation();step(s);return;}
    if(t.closest('#checkout')){e.preventDefault();e.stopImmediatePropagation();pay();return;}
    if(t.closest('#cart-open,#toast-view')){if(!CART)loading(true);stocked().then(refresh).catch(function(err){loading(false);warn(err);});}
  },true);
  ['pointerdown','focusin'].forEach(function(ev){D.addEventListener(ev,function(e){if(e.target.closest&&e.target.closest('[data-buy],#cart-open'))ready().catch(function(){});},{passive:true});});

  var STATE={};
  SIZES.forEach(function(sz){if(!CFG.products[sz])STATE[sz]='soon';});
  function paint(){
    $$('[data-buy]').forEach(function(b){
      var sz=b.dataset.size||currentSize(),st=STATE[sz]==='soon'||STATE[sz]==='out'?STATE[sz]:'';
      if(!b.dataset.l){var tn=b.firstChild;if(tn&&tn.nodeType===3&&b.children.length){var sp=D.createElement('span');sp.className='ob-l';sp.textContent=tn.textContent;b.replaceChild(sp,tn);}b.dataset.l=(b.querySelector('.ob-l')||b).textContent;}
      var lab=b.querySelector('.ob-l');
      if(st){b.dataset.state=st;b.setAttribute('aria-disabled','true');(lab||b).textContent=L[st];}
      else if(b.dataset.state){delete b.dataset.state;b.removeAttribute('aria-disabled');(lab||b).textContent=b.dataset.l;}
    });
  }
  if(window.MutationObserver)$$('[data-buy]').forEach(function(b){new MutationObserver(paint).observe(b,{attributes:true,attributeFilter:['data-size']});});
  var sizesEl=$('sizes');if(sizesEl)sizesEl.addEventListener('click',function(){setTimeout(paint,0);});
  paint();
  function stock(){
    return ready().then(function(){
      return Promise.all(SIZES.map(function(sz){var p=CFG.products[sz];if(!p)return null;
        return quiet(function(){return salla.api.product.getDetails(p.id);}).then(function(r){var d=r.data||{};
          MAXQ[sz]=+d.max_quantity||0;
          var pr=+(d.sale_price&&d.is_on_sale?d.sale_price:d.price);
          var off=CFG.price&&Math.abs(pr-CFG.price)>.001;
          if(off&&window.console)console.warn('mine/salla: product '+p.id+' ('+sz+' ml) costs '+pr+' in Salla, the site shows '+CFG.price+(CFG.price_lock?': not sold until they match':''));
          if(off&&CFG.price_lock)STATE[sz]='soon';
          else STATE[sz]=(d.is_available===false||d.is_out_of_stock||d.quantity===0)?'out':'ok';}).catch(function(){});}));
    }).then(function(){paint();if(CART)render(CART);});
  }
  var later=window.requestIdleCallback||function(f){return setTimeout(f,1200);};
  addEventListener('load',function(){
    if($('q-add')||cached)setTimeout(function(){later(function(){stocked().then(function(){if(cached)return refresh();}).catch(function(){});},{timeout:3000});},1500);
  });

  }

  var lcf=$('lc-form');
  if(lcf){
    D.addEventListener('submit',function(e){if(e.target!==lcf)return;e.preventDefault();e.stopImmediatePropagation();
      if(LIM_ON)limPay();else{var m=$('lc-msg');if(m)m.textContent=L.not_yet;}},true);
  }
  function limPay(){
    var bag=[],code='',btn=$('lc-send'),m=$('lc-msg');
    try{bag=JSON.parse(localStorage.getItem('mine.limited.bag.v1'))||[];}catch(e){}
    try{code=sessionStorage.getItem('mine.limited.inv')||'';}catch(e){}
    bag=bag.filter(function(k){return !!limId(k);});
    if(!bag.length||!code||!btn||btn.disabled)return;
    var label=btn.textContent,note='MINE-'+code;btn.disabled=true;btn.textContent=L.wait;if(m)m.textContent='';
    ready().then(function(){return quiet(function(){return salla.api.cart.details();});}).then(function(r){
      var have={};(((r.data||{}).cart||{}).items||[]).forEach(function(it){have[String(it.product_id)]=it;});
      return bag.reduce(function(p,k){return p.then(function(){
        var id=limId(k),it=have[String(id)];
        if(it&&it.notes===note)return null;
        return (it?quiet(function(){return salla.cart.deleteItem(it.id);}):Promise.resolve())
          .then(function(){return quiet(function(){return salla.cart.addItem({id:id,quantity:1,notes:note});});});
      });},Promise.resolve());
    }).then(checkoutUrl).then(function(url){try{localStorage.removeItem('mine.limited.bag.v1');}catch(e){}location.href=url;})
      .catch(function(e){warn(e);btn.disabled=false;btn.textContent=label;if(m)m.textContent=L.fail;});
  }

  if(CFG.reviews){
    var STAR='M8 .9l2.16 4.62 5.06.62-3.73 3.48.97 5.01L8 12.16l-4.46 2.47.97-5.01L.78 6.14l5.06-.62z';
    var rvTrack=D.querySelector('#strips .st-rev .st-track');
    if(rvTrack){
      var rvStrip=rvTrack.closest('.strip');rvStrip.hidden=true;
      fetch(CFG.api+'reviews?type=store&per_page=30',{headers:{'Store-Identifier':String(CFG.store_id),'Accept':'application/json','Accept-Language':lang}})
        .then(function(r){return r.json();}).then(function(j){
          var arr=((j&&j.data)||[]).filter(function(x){return x&&String(x.content||x.comment||'').trim();});
          if(!arr.length)return;
          rvTrack.innerHTML=arr.map(function(x){
            var n=Math.max(1,Math.min(5,Math.round(+(x.stars!=null?x.stars:x.rating)||5))),st='';
            for(var i=0;i<5;i++)st+='<path transform="translate('+i*18+' 0)" d="'+STAR+'"'+(i>=n?' class="off"':'')+'/>';
            var who=x.name||(x.customer&&x.customer.name)||'';
            return '<figure class="rvw"><svg class="rvw-st" viewBox="0 0 88 16" role="img" aria-label="'+esc(L.stars.replace('{n}',num(n)))+'">'+st+'</svg>'+
              '<blockquote>'+esc(String(x.content||x.comment).trim())+'</blockquote>'+(who?'<figcaption>'+esc(who)+'</figcaption>':'')+'</figure>';
          }).join('');
          rvStrip.hidden=false;
          var s=$('strips');if(s&&window.CustomEvent)s.dispatchEvent(new CustomEvent('mine:restrip'));
        }).catch(warn);
    }
  }
  if($('rvf')){
    window.MINE_REVIEW_SEND=function(d){
      if(!store('mine.salla.token'))return Promise.reject({html:L.rv_signin});
      return api('orders',{auth:true}).then(function(j){
        var o=(j.data||[]).filter(function(o){var st=o.status,sn=st&&typeof st==='object'?pick(st,['name','customized.name']):st,sl=st&&typeof st==='object'?pick(st,['slug','code','customized.slug']):'';return stepOf(sl,sn)===3;})[0];
        if(!o)throw {html:L.rv_noorder};
        return api('rating/store',{method:'POST',auth:true,body:{order_id:pick(o,['id']),rating:d.rating,comment:d.text}});
      }).catch(function(e){if(e&&e.html)throw e;if(e&&(e.status===401||e.status===400)){store('mine.salla.token',null);throw {html:L.rv_signin};}throw e;});
    };
  }

  var A=L.acc||{},PG=D.querySelector('[data-acc]'),PAGE=PG&&PG.getAttribute('data-acc');
  var DEMO=/[?&]demo(=|&|$)/.test(location.search),PRE=lang==='ar'?'/mine-preview/client-v2-fixed/ar':'/mine-preview/client-v2-fixed',HOME=PRE+'/',DQ=DEMO?'?demo':'';
  var TOKEN='mine.salla.token',UKEY='mine.salla.user';
  function api(path,o){o=o||{};var h={'Store-Identifier':String(CFG.store_id),'Accept':'application/json','Accept-Language':lang};
    if(o.body)h['Content-Type']='application/json';var tk=store(TOKEN);if(o.auth&&tk)h.Authorization='Bearer '+tk;
    return fetch(CFG.api+path,{method:o.method||'GET',headers:h,body:o.body?JSON.stringify(o.body):undefined}).then(function(r){
      return r.json().catch(function(){return {};}).then(function(j){if(!r.ok||j.success===false){var e=new Error('api');e.status=r.status;e.body=j;throw e;}return j;});});}
  function pick(o,keys){for(var i=0;i<keys.length;i++){var k=keys[i].split('.'),v=o;for(var j=0;j<k.length&&v!=null;j++)v=v[k[j]];if(v!=null&&v!=='')return v;}return null;}
  function amount(v){if(v==null)return null;if(typeof v==='object')v=v.amount!=null?v.amount:v.value;return v==null||isNaN(+v)?null:+v;}
  function dateOf(v){if(v&&typeof v==='object')v=v.date||v.value;if(!v)return null;var d=new Date(String(v).replace(' ','T'));return isNaN(d)?null:d;}
  function when(v,short){var d=dateOf(v);if(!d)return v?esc(v):'';
    return d.toLocaleDateString(lang==='ar'?'ar-SA-u-ca-gregory-nu-arab':'en-GB',short?{day:'numeric',month:'short'}:{day:'numeric',month:'long',year:'numeric'}).toLowerCase();}
  function stepOf(slug,name){var s=String(slug||'').toLowerCase()+' '+String(name||'');
    if(/cancel|\u0645\u0644\u063a/.test(s))return 'x';if(/restor|refund|return|\u0645\u0633\u062a\u0631\u062c\u0639/.test(s))return 'r';
    if(/deliver(ed)?$|delivered|complet|\u062a\u0645 \u0627\u0644\u062a\u0648\u0635\u064a\u0644|\u0645\u0643\u062a\u0645\u0644/.test(s))return 3;
    if(/delivering|shipp|\u062c\u0627\u0631\u064a \u0627\u0644\u062a\u0648\u0635\u064a\u0644|\u0628\u0627\u0644\u0637\u0631\u064a\u0642|\u062a\u0645 \u0627\u0644\u0634\u062d\u0646/.test(s))return 2;
    if(/progress|process|\u0642\u064a\u062f \u0627\u0644\u062a\u0646\u0641\u064a\u0630/.test(s))return 1;
    if(/pending|review|\u0628\u0627\u0646\u062a\u0638\u0627\u0631|\u0628\u0625\u0646\u062a\u0638\u0627\u0631/.test(s))return 0;return -1;}
  function statusOf(o){var st=o&&o.status,sn=st&&typeof st==='object'?pick(st,['name','customized.name']):st,sl=st&&typeof st==='object'?pick(st,['slug','code','customized.slug']):'';
    var k=stepOf(sl,sn);return {k:k,label:k==='x'?L.cancelled:k==='r'?L.returned:(k>=0?A.steps[k===3?1:0]:esc(sn||''))};}
  if(!PAGE||!A.steps)return;

  var DM=L.demo||{};
  if(DEMO&&DM.orders){var p330=CFG.products['330'];DM.orders.forEach(function(o){o.items.forEach(function(it){if(it.product_id==='__330__')it.product_id=p330?p330.id:0;});});
    DM.notes.forEach(function(n){n.date=new Date(Date.now()-n.hours*36e5).toISOString();});}

  var CHEV='<svg class="fc" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>';
  var CHEVB='<svg class="fc fc-back" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>';
  function pidOf(it){return pick(it,['product_id','product.id','id']);}
  function tile(it,sm){var sz=it&&sizeOf(it),img=!sz&&it&&pick(it,['product_image','image','thumbnail','product.image.url','product.thumbnail','product.image']);
    return '<span class="ft'+(sm?' sm':'')+'">'+(img&&typeof img==='string'?'<img src="'+esc(img)+'" alt="" loading="lazy">':
      '<img class="tl" src="'+TW[0]+'" alt="" width="960" height="1200" loading="lazy"><img class="td" src="'+TW[1]+'" alt="" width="960" height="1200" loading="lazy">')+'</span>';}
  function itemName(it){var sz=sizeOf(it),q=+pick(it,['quantity'])||1,p=sz&&CFG.products[sz];
    return sz?cartons((p?p.cartons:12)*q)+(lang==='ar'?'\u060c ':' \u00b7 ')+num(sz)+' '+L.ml:esc(pick(it,['name','product_name','product.name'])||'')+(q>1?' \u00d7 '+num(q):'');}
  function itemRow(it,extra){var sz=sizeOf(it),tot=amount(pick(it,['total','amounts.total','price']));
    return '<div class="fi">'+tile(it)+'<div class="fi-t"><b class="fbr">'+A.brand+'</b><span class="fn">'+itemName(it)+'</span>'+
      (sz?'<span class="fd">'+A.per.replace('{n}',num(PER[sz]))+'</span>':'')+(extra||'')+'</div><span class="fp">'+(tot!=null?money(tot):'')+'</span></div>';}
  function track(k,first){k=k===3?1:0;
    return '<div class="ftr" style="--k:'+k+'"><div class="ftr-bar"><i></i></div><ol>'+A.steps.map(function(t,i){
      return '<li class="'+(i<=k?'on':'')+(i===k?' now':'')+'"><span>'+t+'</span><small>'+(i===0&&first?first:'')+'</small></li>';}).join('')+'</ol></div>';}
  function addrOf(o){var a=pick(o,['shipping.address','shipping_address','address','customer.address']);
    if(a&&typeof a==='object')a=[pick(a,['street_number','street','address_line','line1','description']),pick(a,['district','block']),pick(a,['city.name','city']),pick(a,['postal_code','zip'])].filter(function(x){return x&&typeof x!=='object';}).join(lang==='ar'?'\u060c ':', ');
    return a?esc(a):'';}
  function trackOf(o){return {name:pick(o,['shipping.company.name','shipping.company','shipping.name','shipment.company','shipments.0.company.name','shipping_company.name']),
    no:pick(o,['shipping.tracking_number','shipping.number','shipment.tracking_number','shipments.0.tracking_number','shipment.number']),
    link:pick(o,['shipping.tracking_link','shipping.tracking_url','shipment.tracking_link','shipments.0.tracking_link'])};}
  function noTrack(o){var k=statusOf(o).k;return window.MINE_NO_TRACK&&typeof k==='number'&&k>=0&&k<3?esc(window.MINE_NO_TRACK):'';}
  function blocks(o){var t=trackOf(o),pay=pick(o,['payment_method.name','payment.method.name','payment_method','payment.method','payment.name']),ph=pick(o,['customer.mobile','customer.phone','phone']);
    if(ph&&typeof ph==='object')ph=(pick(ph,['code'])||'')+' '+(pick(ph,['number'])||'');if(pay&&typeof pay==='object')pay=pick(pay,['name','slug']);
    function b(h,x){return x?'<div><h3>'+h+'</h3><p>'+x+'</p></div>':'';}
    var tn=t.no?(t.link?'<a href="'+esc(t.link)+'" target="_blank" rel="noopener" dir="ltr">'+esc(t.no)+'</a>':'<span dir="ltr">'+esc(t.no)+'</span>'):'';
    var out=b(A.ship_to,addrOf(o))+b(A.company,[t.name?esc(t.name):'',tn||noTrack(o)].filter(Boolean).join('<br>'))+b(A.payment,pay?esc(pay):'')+b(A.mobile,ph?'<bdi dir="ltr">'+esc(ph)+'</bdi>':'');
    return '<div class="fblocks">'+out+'</div>';}
  function sums(o,btn){var sub=amount(pick(o,['amounts.sub_total','sub_total'])),sh=amount(pick(o,['amounts.shipping_cost','shipping_cost'])),tot=amount(pick(o,['amounts.total','total']));
    return '<aside class="fsum"><dl class="frows">'+(sub!=null?'<div><dt>'+A.subtotal+'</dt><dd>'+money(sub)+'</dd></div>':'')+
      '<div><dt>'+A.delivery+'</dt><dd>'+(sh?money(sh):A.free)+'</dd></div>'+(tot!=null?'<div class="ftot"><dt>'+A.total+'</dt><dd>'+money(tot)+'</dd></div>':'')+'</dl>'+(btn||'')+'</aside>';}
  function orderHref(id){return PRE+'/account/order/?id='+encodeURIComponent(id)+(DEMO?'&demo':'');}
  function field(f,n,on,t){var x=f.querySelector('[data-f="'+n+'"]');if(!x)return;x.classList.toggle('bad',on);var e=x.querySelector('.ferr');if(e)e.textContent=on?(t||A.req):'';}
  function fmsg(f,t){var m=f.querySelector('.fmsg');if(m)m.textContent=t||'';}
  function clean(v){var d=latin(v).replace(/\D/g,'');if(d.indexOf('966')===0)d=d.slice(3);if(d.charAt(0)==='0')d=d.slice(1);return d;}

  function me(){if(DEMO)return Promise.resolve(DM.user);
    var c=null;try{c=JSON.parse(sessionStorage.getItem(UKEY));}catch(e){}if(c)return Promise.resolve(c);
    return api('auth/user',{auth:true}).then(function(j){var u=j.data||{};try{sessionStorage.setItem(UKEY,JSON.stringify(u));}catch(e){}return u;});}
  function signedOut(){store(TOKEN,null);try{sessionStorage.removeItem(UKEY);}catch(e){}}
  function authFail(e){if(e&&(e.status===401||e.status===400||e.status===403)){signedOut();showIn();return true;}return false;}

  var IN=$('acc-in'),ON=$('acc-on'),MAIN=$('acc-main'),PHONE='',CODE='',tmr=0;
  function inStep(k){['phone','code','new'].forEach(function(s){var f=$('in-'+s);if(f){f.hidden=s!==k;if(s===k){f.classList.remove('fx');void f.offsetWidth;f.classList.add('fx');}}});
    var f=$('in-'+k),i=f&&f.querySelector('input');if(i)setTimeout(function(){i.focus();},60);}
  function showIn(){if(!IN)return;IN.hidden=false;if(ON)ON.hidden=true;inStep('phone');}
  function countdown(){var r=$('in-resend'),sp=r&&r.querySelector('span'),s=30;if(!r)return;r.disabled=true;clearInterval(tmr);
    sp.textContent='0:30';tmr=setInterval(function(){s--;sp.textContent=s>0?'0:'+('0'+s).slice(-2):'';if(s<=0){clearInterval(tmr);r.disabled=false;}},1000);}
  function signedIn(tk){if(tk)store(TOKEN,tk);try{sessionStorage.removeItem(UKEY);}catch(e){}
    if(PAGE==='thanks'){location.reload();return;}IN.hidden=true;ON.hidden=false;view();}
  if(IN){
    var fP=$('in-phone'),fC=$('in-code'),fN=$('in-new'),boxes=[].slice.call(fC.querySelectorAll('.fotp-d'));
    fP.addEventListener('submit',function(e){e.preventDefault();var p=clean(fP.elements.phone.value),btn=fP.querySelector('.fb');fmsg(fP);
      if(!/^5\d{8}$/.test(p)){field(fP,'phone',true,A.bad_phone);fP.elements.phone.focus();return;}field(fP,'phone',false);
      PHONE=p;$('in-num').textContent='+966 '+p.replace(/(\d{2})(\d{3})(\d{4})/,'$1 $2 $3');
      if(DEMO){inStep('code');countdown();return;}
      btn.disabled=true;api('auth/mobile/send_verification',{method:'POST',body:{phone:p,country_code:'SA'}})
        .then(function(){boxes.forEach(function(b){b.value='';});inStep('code');countdown();})
        .catch(function(err){var f=err&&err.body&&err.body.error&&err.body.error.fields;if(f&&f.phone)field(fP,'phone',true,A.bad_phone);else fmsg(fP,A.fail);})
        .then(function(){btn.disabled=false;});});
    function code(){return boxes.map(function(b){return latin(b.value);}).join('');}
    function verify(){var c=code(),btn=fC.querySelector('.fb');if(c.length!==4||btn.disabled)return;fmsg(fC);CODE=c;
      if(DEMO){inStep('new');return;}
      btn.disabled=true;api('auth/mobile/verify',{method:'POST',body:{phone:PHONE,country_code:'SA',code:c}}).then(function(j){var d=j.data||{};
        if(d.case==='authenticated'&&d.token){signedIn(d.token);return;}
        var tk=d.token||d.access_token||(d.auth&&d.auth.token);if(tk){signedIn(tk);return;}
        inStep('new');
      }).catch(function(){fmsg(fC,A.bad_code);fC.querySelector('.fotp').classList.add('shake');setTimeout(function(){fC.querySelector('.fotp').classList.remove('shake');},500);
        boxes.forEach(function(b){b.value='';});boxes[0].focus();}).then(function(){btn.disabled=false;});}
    boxes.forEach(function(b,i){
      b.addEventListener('input',function(){var v=latin(b.value).replace(/\D/g,'');if(v.length>1){v.split('').slice(0,4-i).forEach(function(ch,j){boxes[i+j].value=ch;});}else b.value=v;
        var nx=boxes[Math.min(3,i+Math.max(1,v.length))];if(v&&nx&&nx!==b)nx.focus();if(code().length===4)setTimeout(verify,120);});
      b.addEventListener('keydown',function(e){if(e.key==='Backspace'&&!b.value&&boxes[i-1]){boxes[i-1].focus();boxes[i-1].value='';}});
      b.addEventListener('paste',function(e){var t=latin((e.clipboardData||window.clipboardData).getData('text')||'').replace(/\D/g,'').slice(0,4);if(!t)return;e.preventDefault();
        boxes.forEach(function(x,j){x.value=t.charAt(j)||'';});if(t.length===4)verify();});});
    fC.addEventListener('submit',function(e){e.preventDefault();verify();});
    $('in-change').addEventListener('click',function(){inStep('phone');});
    $('in-resend').addEventListener('click',function(){if(DEMO){countdown();return;}
      api('auth/resend_verification',{method:'POST',body:{type:'mobile',phone:PHONE,country_code:'SA'}}).then(countdown).catch(function(){fmsg(fC,A.fail);});});
    fN.addEventListener('submit',function(e){e.preventDefault();var fn=fN.elements.first_name.value.trim(),ln=fN.elements.last_name.value.trim(),btn=fN.querySelector('.fb');
      field(fN,'first_name',!fn);field(fN,'last_name',!ln);if(!fn||!ln)return;fmsg(fN);
      if(DEMO){signedIn('');return;}
      btn.disabled=true;var body={first_name:fn,last_name:ln,phone:PHONE,country_code:'SA',country_key:'966',verified_by:'phone',code:CODE};
      var em=fN.elements.email.value.trim();if(em)body.email=em;
      api('auth/register',{method:'POST',body:body}).then(function(j){var d=j.data||{},tk=d.token||d.access_token;if(tk)signedIn(tk);else{fmsg(fN,A.fail);}})
        .catch(function(err){var f=err&&err.body&&err.body.error&&err.body.error.fields;if(f&&f.email)field(fN,'email',true);fmsg(fN,(err&&err.body&&err.body.error&&err.body.error.message)||A.fail);})
        .then(function(){btn.disabled=false;});});
    var out=$('acc-out');if(out)out.addEventListener('click',function(){if(!DEMO&&store(TOKEN))api('auth/logout',{method:'POST',auth:true}).catch(function(){});signedOut();
      if(DEMO){location.href=PRE+'/account/?demo=signin';return;}showIn();});
  }
  if(DEMO)[].forEach.call(D.querySelectorAll('[data-nav]'),function(a){a.href+='?demo';});

  function load(){if(MAIN)MAIN.innerHTML='<div class="fload"></div>';}
  function fail(e){if(authFail(e))return;if(MAIN)MAIN.innerHTML='<p class="fempty">'+(e&&e.status===404||e&&e.status===410?A.not_found:A.fail)+'</p>';}
  function greet(){var h=$('acc-hi');me().then(function(u){var n=u&&u.first_name;if(h)h.textContent=n?A.hi.replace('{n}',n):A.hi0;
    var f=$('acc-details');if(f)fillDetails(f,u);}).catch(function(e){authFail(e);});}
  function view(){greet();
    if(PAGE==='orders')return orders();if(PAGE==='order')return order();if(PAGE==='notifications')return notes();if(PAGE==='details')return details();if(PAGE==='settings')return settings();}

  function orders(){load();(DEMO?Promise.resolve({data:DM.orders}):api('orders?with_items=1',{auth:true})).then(function(j){var arr=j.data||[];
      if(!arr.length){MAIN.innerHTML='<h2 class="fh2 fx" style="--i:1">'+A.orders_h+'</h2><div class="fempty fx" style="--i:2"><p>'+A.none+'</p><a class="fb" href="'+HOME+'#order">'+A.shop+'</a></div>';return;}
      MAIN.innerHTML='<h2 class="fh2 fx" style="--i:1">'+A.orders_h+'</h2><div class="fords">'+arr.map(function(o,i){var s=statusOf(o),k=s.k,items=o.items||o.products||[],tot=amount(pick(o,['total','amounts.total']));
        var cls=k==='x'||k==='r'?'off':(typeof k==='number'&&k>=0&&k<3?'on':'');
        return '<a class="ford fx" style="--i:'+Math.min(i+2,8)+'" href="'+orderHref(pick(o,['id']))+'"><dl class="fmeta"><div><dt>'+A.placed+'</dt><dd>'+when(pick(o,['date','created_at','created']))+'</dd></div>'+
          '<div><dt>'+A.ord_no+'</dt><dd><bdi dir="ltr">#'+esc(pick(o,['reference_id','reference','id']))+'</bdi></dd></div><div><dt>'+A.status+'</dt><dd class="fst '+cls+'"><i></i>'+s.label+'</dd></div>'+
          (tot!=null?'<div><dt>'+A.total+'</dt><dd>'+money(tot)+'</dd></div>':'')+'</dl><div class="ford-b">'+tile(items[0],1)+'<span class="fn">'+(items[0]?itemName(items[0]):'')+
          (items.length>1?' +'+num(items.length-1):'')+'</span><span class="fview">'+A.view+CHEV+'</span></div></a>';}).join('')+'</div>';
    }).catch(fail);}

  function rated(o){var r=o.ratings||o.rating;return !!(r&&(r.length||r.store||r.rating));}
  function order(){var id=(location.search.match(/[?&]id=([^&]+)/)||[])[1];id=id&&decodeURIComponent(id);
    if(!id){location.replace(PRE+'/account/'+DQ);return;}load();
    var got=DEMO?Promise.resolve({data:DM.orders.filter(function(o){return String(o.id)===String(id);})[0]||DM.orders[0]}):api('orders/'+encodeURIComponent(id),{auth:true});
    got.then(function(j){var o=(j.data&&j.data.order)||j.data||j.order||{};var s=statusOf(o),k=s.k,items=o.items||o.products||[];
      var pay=k===0&&pick(o,['payment_url','urls.payment']),btns='';
      if(pay)btns+='<a class="fb" href="'+esc(pay)+'">'+L.pay+'</a>';
      else if(k===3)btns+='<button class="fb" type="button" id="again">'+A.again+'</button>';
      btns+='<button class="fb ghost" type="button" id="inv-go">'+A.invoice+'</button>';
      var d=pick(o,['date','created_at','created']);
      MAIN.innerHTML='<a class="fback fx" href="'+PRE+'/account/'+DQ+'">'+CHEVB+A.orders_h+'</a>'+
        '<h2 class="fh2 fx" style="--i:1">'+A.order_h+' <bdi dir="ltr">#'+esc(pick(o,['reference_id','reference','id']))+'</bdi></h2><p class="fsub fx" style="--i:1">'+when(d)+'</p>'+
        '<div class="fx" style="--i:2">'+(typeof k==='number'&&k>=0?track(k,when(d,1)):'<p class="fst off"><i></i>'+s.label+'</p>')+'</div>'+
        (btns?'<p class="fbtns fx" style="--i:3">'+btns+'</p>':'')+'<div class="fx" style="--i:4">'+items.map(function(it){return itemRow(it);}).join('')+'</div>'+
        '<div class="fx" style="--i:5">'+blocks(o)+sums(o)+'</div>'+(k===3&&!rated(o)?A.rate_form:'')+
        (typeof k==='number'&&k!==3&&canCancel(o,k)?'<div class="fcan fx" style="--i:6" id="ocan"></div>':'');
      cancelBox(o,pick(o,['id'])||id);
      var ig=$('inv-go');if(ig)ig.addEventListener('click',function(){invoice(o);});
      var ag=$('again');if(ag)ag.addEventListener('click',function(){again(items,ag);});
      var rf=$('rate');if(rf)rateForm(rf,pick(o,['id'])||id);
    }).catch(fail);}
  function canCancel(o,k){var f=pick(o,['can_cancel','rules.can_cancel']);if(f!=null)return f===true||f===1||f==='1'||f==='true';return k===0;}
  function cancelBox(o,id){var box=$('ocan');if(!box)return;
    var rs=(Array.isArray(o.cancellation_reasons)?o.cancellation_reasons:[]).filter(function(r){return r&&r.is_active!==false;}).sort(function(a,b){return (a.sort||0)-(b.sort||0);});
    function name(r){var t=r.translations&&r.translations[lang];return esc((t&&t.name)||r.name||'');}
    function idle(){box.innerHTML='<button type="button" class="fl" id="ocan-go">'+A.can+'</button>';$('ocan-go').addEventListener('click',ask);}
    function ask(){box.innerHTML='<form class="fcan-f fx" id="ocan-f" novalidate><h3>'+A.can_q+'</h3>'+
        (rs.length?'<p class="fcan-s">'+A.can_sub+'</p><div class="fcan-r" role="radiogroup">'+rs.map(function(r){return '<label><input type="radio" name="reason" value="'+esc(r.id)+'"'+(r.slug==='other'?' data-other="1"':'')+'><span>'+name(r)+'</span></label>';}).join('')+'</div>'+
          '<label class="ff-f" id="ocan-n" hidden><span>'+A.can_note+'</span><textarea name="note" rows="3" maxlength="250"></textarea></label>':'')+
        '<p class="fdel-b"><button class="fb fdanger" type="submit">'+A.can_ok+'</button><button class="fb ghost" type="button" id="ocan-no">'+A.can_back+'</button></p><p class="ferr fmsg" role="alert"></p></form>';
      var f=$('ocan-f'),nt=$('ocan-n');$('ocan-no').addEventListener('click',idle);
      function picked(){return f.querySelector('input[name="reason"]:checked');}
      f.addEventListener('change',function(){var c=picked();fmsg(f);if(nt){nt.hidden=!(c&&c.hasAttribute('data-other'));if(!nt.hidden)f.elements.note.focus();}});
      f.addEventListener('submit',function(e){e.preventDefault();var c=picked(),btn=f.querySelector('.fb'),body={};
        if(rs.length){if(!c){fmsg(f,A.can_pick);return;}body.reasons=[String(c.value)];
          if(c.hasAttribute('data-other')){var n=f.elements.note.value.trim();if(!n){fmsg(f,A.can_write);f.elements.note.focus();return;}body.reason_note=n.slice(0,250);}}
        fmsg(f);
        if(DEMO){o.status={slug:'canceled',name:L.cancelled};o.can_cancel=false;order();return;}
        btn.disabled=true;
        api('orders/cancel/'+encodeURIComponent(id),{method:'POST',auth:true,body:body}).then(function(){order();})
          .catch(function(e){btn.disabled=false;if(e&&e.status===401){authFail(e);return;}fmsg(f,(e&&e.body&&e.body.error&&e.body.error.message)||A.fail);});});
      $('ocan-no').focus();}
    idle();}
  function invoice(o){me().catch(function(){return {};}).then(function(u){u=u||{};
    var ref=esc(pick(o,['reference_id','reference','id'])),items=o.items||o.products||[],d=pick(o,['date','created_at','created']);
    var sub=amount(pick(o,['amounts.sub_total','sub_total'])),sh=amount(pick(o,['amounts.shipping_cost','shipping_cost'])),tot=amount(pick(o,['amounts.total','total']));
    var pay=pick(o,['payment_method.name','payment.method.name','payment_method','payment.method','payment.name']);if(pay&&typeof pay==='object')pay=pick(pay,['name','slug']);
    var nm=[pick(o,['customer.first_name'])||u.first_name,pick(o,['customer.last_name'])||u.last_name].filter(Boolean).join(' ')||pick(o,['customer.name'])||'';
    var ph=pick(o,['customer.mobile','customer.phone'])||u.phone||u.mobile;if(ph&&typeof ph==='object')ph=(pick(ph,['code'])||'')+' '+(pick(ph,['number'])||'');
    var ad=addrOf(o);
    function row(a,b,c){return '<div'+(c?' class="'+c+'"':'')+'><dt>'+a+'</dt><dd>'+b+'</dd></div>';}
    MAIN.innerHTML='<a class="fback fx noprint" href="#" id="inv-back">'+CHEVB+A.order_h+' <bdi dir="ltr">#'+ref+'</bdi></a>'+
      '<article class="finv fx" style="--i:1"><header class="finv-h"><b class="finv-b" dir="ltr">mine.</b><div><h2 class="fh2">'+A.invoice+'</h2><p><bdi dir="ltr">#'+ref+'</bdi>'+(d?' \u00b7 '+when(d):'')+'</p></div></header>'+
      '<div class="finv-2"><div><h3>'+A.inv_from+'</h3><p>'+A.seller+'<br>'+A.cr_line+'</p></div>'+
      '<div><h3>'+A.inv_to+'</h3><p>'+[esc(nm),ph?'<bdi dir="ltr">'+esc(String(ph).trim())+'</bdi>':'',ad].filter(Boolean).join('<br>')+'</p></div></div>'+
      '<div class="finv-i">'+items.map(function(it){var t=amount(pick(it,['total','amounts.total','price']));
        return '<div><span><b>'+A.brand+'</b> '+itemName(it)+'</span><span>'+(t!=null?money(t):'')+'</span></div>';}).join('')+'</div>'+
      '<dl class="frows finv-t">'+(sub!=null?row(A.subtotal,money(sub)):'')+row(A.delivery,sh?money(sh):A.free)+(tot!=null?row(A.total,money(tot),'ftot'):'')+(pay?row(A.payment,esc(pay)):'')+'</dl></article>'+
      '<p class="fbtns fx noprint" style="--i:2"><button class="fb" type="button" id="inv-print">'+A.print+'</button></p>';
    $('inv-back').addEventListener('click',function(e){e.preventDefault();order();});
    $('inv-print').addEventListener('click',function(){window.print();});
    window.scrollTo(0,0);});}
  function again(items,btn){if(DEMO){location.href=PRE+'/cart/?demo';return;}
    var known=items.filter(function(it){return sizeOf(it)||limKey(pidOf(it));});
    if(!CFG.live||!known.length){location.href=HOME+'#order';return;}
    btn.disabled=true;btn.textContent=L.wait;
    ready().then(function(){return known.reduce(function(p,it){return p.then(function(){return quiet(function(){return salla.cart.addItem(withNote({id:pidOf(it),quantity:+pick(it,['quantity'])||1},noteOf(it)));});});},Promise.resolve());})
      .then(function(){location.href=PRE+'/cart/';}).catch(function(){btn.disabled=false;btn.textContent=A.again;});}
  function rateForm(f,id){var labs=[].slice.call(f.querySelectorAll('.fstars label')),val=0;
    labs.forEach(function(l,i){l.querySelector('input').addEventListener('change',function(){val=i+1;labs.forEach(function(x,j){x.classList.toggle('on',j<=i);});});});
    f.addEventListener('submit',function(e){e.preventDefault();if(!val){fmsg(f,A.rate_h);return;}var btn=f.querySelector('.fb');fmsg(f);
      var done=function(){f.innerHTML='<h2 class="fh2">'+A.rated+'</h2>';};
      if(DEMO){done();return;}btn.disabled=true;
      api('rating/store',{method:'POST',auth:true,body:{order_id:id,rating:val,comment:f.elements.comment.value.trim()}}).then(done)
        .catch(function(e){if(!authFail(e))fmsg(f,(e&&e.body&&e.body.error&&e.body.error.message)||A.fail);}).then(function(){btn.disabled=false;});});}

  function notes(){load();(DEMO?Promise.resolve({data:DM.notes}):api('notifications',{auth:true})).then(function(j){var arr=j.data||[],today=[],before=[],now=new Date();
      arr.forEach(function(n){var d=dateOf(pick(n,['date','created_at','created']));(d&&d.toDateString()===now.toDateString()?today:before).push(n);});
      function row(n){var d=dateOf(pick(n,['date','created_at','created'])),read=!!pick(n,['is_read','read','seen','read_at']),oid=pick(n,['order_id','data.order_id','model_id']),url=pick(n,['url','link','action.url']);
        var href=oid?orderHref(oid):(url&&/^https?:/.test(url)?url:'');
        var t=d?(d.toDateString()===now.toDateString()?d.toLocaleTimeString(lang==='ar'?'ar-SA-u-nu-arab':'en-GB',{hour:'numeric',minute:'2-digit'}).toLowerCase():when(d.toISOString(),1)):'';
        return '<li class="'+(read?'':'new')+'"><a'+(href?' href="'+esc(href)+'"':'')+'><i class="fdot" aria-hidden="true"></i><span>'+esc(pick(n,['message','content','title','body','text'])||'').replace(/#(\d+)/g,'<bdi dir="ltr">#$1</bdi>')+'</span><small>'+t+'</small></a></li>';}
      var h='<h2 class="fh2 fx" style="--i:1">'+A.notes_h+'</h2>';
      if(!arr.length)h+='<p class="fempty fx" style="--i:2">'+A.no_notes+'</p>';
      if(today.length)h+='<h3 class="fgrp fx" style="--i:2">'+A.today+'</h3><ul class="fnotes fx" style="--i:2">'+today.map(row).join('')+'</ul>';
      if(before.length)h+='<h3 class="fgrp fx" style="--i:3">'+A.earlier+'</h3><ul class="fnotes fx" style="--i:3">'+before.map(row).join('')+'</ul>';
      MAIN.innerHTML=h;
      if(!DEMO&&arr.some(function(n){return !pick(n,['is_read','read','seen','read_at']);}))api('notifications/read-all',{method:'PUT',auth:true}).catch(function(){});
    }).catch(fail);}

  function details(){MAIN.innerHTML='<h2 class="fh2 fx" style="--i:1">'+A.details_h+'</h2><form class="fform fx" style="--i:2" id="acc-details" novalidate>'+
      '<div class="f2"><label class="ff-f" data-f="first_name"><span>'+A.first+'</span><input name="first_name" autocomplete="given-name"><em class="ferr"></em></label>'+
      '<label class="ff-f" data-f="last_name"><span>'+A.last+'</span><input name="last_name" autocomplete="family-name"><em class="ferr"></em></label></div>'+
      '<div class="f2"><label class="ff-f"><span>'+A.mobile+'</span><span class="fph fdis"><b dir="ltr">+966</b><input name="phone" type="tel" dir="ltr" disabled></span></label>'+
      '<label class="ff-f" data-f="email"><span>'+A.email+' <i>'+A.opt+'</i></span><input name="email" type="email" dir="ltr" autocomplete="email"><em class="ferr"></em></label></div>'+
      '<button class="fb" type="submit">'+A.save+'</button><p class="fok-l fmsg" role="status"></p></form>';
    var f=$('acc-details');
    f.addEventListener('submit',function(e){e.preventDefault();var b={first_name:f.elements.first_name.value.trim(),last_name:f.elements.last_name.value.trim()},em=f.elements.email.value.trim(),btn=f.querySelector('.fb');
      field(f,'first_name',!b.first_name);field(f,'last_name',!b.last_name);if(!b.first_name||!b.last_name)return;if(em)b.email=em;fmsg(f);
      if(DEMO){fmsg(f,A.saved);return;}btn.disabled=true;
      api('profile/update',{method:'POST',auth:true,body:b}).then(function(){try{sessionStorage.removeItem(UKEY);}catch(x){}fmsg(f,A.saved);greet();})
        .catch(function(e){if(authFail(e))return;var fl=e&&e.body&&e.body.error&&e.body.error.fields;if(fl&&fl.email)field(f,'email',true,fl.email[0]);else fmsg(f,A.fail);})
        .then(function(){btn.disabled=false;});});}
  function fillDetails(f,u){if(!u)return;f.elements.first_name.value=u.first_name||'';f.elements.last_name.value=u.last_name||'';f.elements.email.value=u.email||'';
    var ph=u.phone||u.mobile;if(ph&&typeof ph==='object')ph=pick(ph,['number']);f.elements.phone.value=String(ph||'').replace(/^\+?966/,'').replace(/(\d{2})(\d{3})(\d{4})$/,'$1 $2 $3');}

  function settings(){var DR='account/data-request',RT='delete_account',U={},kind='mobile',tick=0;
    MAIN.innerHTML='<h2 class="fh2 fx" style="--i:1">'+A.settings_h+'</h2><div class="fset fx" style="--i:2">'+
      '<div class="fset-r" id="set-pr"><div class="fset-t"><h3 id="set-pr-h">'+A.promo+'</h3><p>'+A.promo_d+'</p></div>'+
      '<button class="fsw" type="button" role="switch" aria-checked="false" aria-labelledby="set-pr-h" id="set-promo" disabled><i></i></button><p class="ferr fmsg" role="alert"></p></div>'+
      '<div class="fset-r" id="set-del"></div></div>';
    var sw=$('set-promo'),rowP=$('set-pr'),box=$('set-del');
    function on(v){sw.setAttribute('aria-checked',v?'true':'false');}
    function isOn(){return sw.getAttribute('aria-checked')==='true';}
    sw.addEventListener('click',function(){var v=!isOn();on(v);fmsg(rowP);if(DEMO)return;sw.disabled=true;
      api('profile/settings',{method:'POST',auth:true,body:{name:'is_notifiable',value:v}}).then(function(){try{sessionStorage.removeItem(UKEY);}catch(x){}})
        .catch(function(e){on(!v);if(e&&e.status===401){authFail(e);return;}fmsg(rowP,A.fail);}).then(function(){sw.disabled=false;});});
    function days(n){if(lang!=='ar')return n+(n===1?' day':' days');
      return n===1?'\u064a\u0648\u0645 \u0648\u0627\u062d\u062f':n===2?'\u064a\u0648\u0645\u064a\u0646':n>=3&&n<=10?num(n)+' \u0623\u064a\u0627\u0645':num(n)+' \u064a\u0648\u0645\u064b\u0627';}
    function left(at){at=+at;if(!at||isNaN(at))return null;var ms=at>1e12?at:at*1000;return Math.max(0,Math.ceil((ms-Date.now())/864e5));}
    function target(){if(kind==='email')return esc(U.email||'');var ph=U.phone||U.mobile;if(ph&&typeof ph==='object')ph=pick(ph,['number']);
      return '+966 '+esc(String(ph||'').replace(/^\+?966/,'').replace(/(\d{2})(\d{3})(\d{4})$/,'$1 $2 $3'));}
    function errOf(e){return (e&&e.body&&e.body.error&&e.body.error.message)||A.fail;}
    function gone(e){if(e&&e.status===401){authFail(e);return true;}return false;}
    function busy(b,v){if(b)b.disabled=v;}
    function idle(){clearInterval(tick);box.className='fset-r';box.innerHTML='<div class="fset-t"><h3>'+A.del+'</h3><p>'+A.del_d+'</p></div><button class="fb ghost fsm" type="button" id="del-go">'+A.del+'</button>';
      $('del-go').addEventListener('click',ask);}
    function ask(){box.className='fset-r fdel';box.innerHTML='<div class="fset-t fx"><h3>'+A.del_q+'</h3><p>'+A.del_w+'</p><p class="fdel-b"><button class="fb fdanger" type="button" id="del-yes">'+A.del+'</button>'+
        '<button class="fb ghost" type="button" id="del-no">'+A.cancel+'</button></p><p class="ferr fmsg" role="alert"></p></div>';
      $('del-no').addEventListener('click',idle);$('del-yes').addEventListener('click',function(){send($('del-yes'));});$('del-no').focus();}
    function send(btn){fmsg(box);if(DEMO){code();return;}busy(btn,true);
      api(DR,{method:'POST',auth:true,body:{request_type:RT,type:kind}}).then(code).catch(function(e){busy(btn,false);if(!gone(e))fmsg(box,errOf(e));});}
    function code(){var bx='';for(var i=0;i<4;i++)bx+='<input class="fotp-d" inputmode="numeric" maxlength="1" aria-label="'+(i+1)+'"'+(i===0?' autocomplete="one-time-code"':'')+'>';
      box.className='fset-r fdel';box.innerHTML='<form class="fset-t fx" id="del-f" novalidate><h3>'+A.del_code_h+'</h3><p>'+A.del_code+' <bdi dir="ltr">'+target()+'</bdi></p>'+
        '<div class="fotp" dir="ltr">'+bx+'</div><p class="fdel-b"><button class="fb fdanger" type="submit">'+A.del_ok+'</button><button class="fb ghost" type="button" id="del-no">'+A.cancel+'</button></p>'+
        '<p class="ferr fmsg" role="alert"></p><p class="flinks"><button type="button" class="fl" id="del-re" disabled>'+A.resend+' <span dir="ltr"></span></button>'+
        (U.email?'<button type="button" class="fl" id="del-sw">'+(kind==='mobile'?A.via_email:A.via_mobile)+'</button>':'')+'</p></form>';
      var f=$('del-f'),bs=[].slice.call(f.querySelectorAll('.fotp-d')),re=$('del-re'),sp=re.querySelector('span'),s=30,swb=$('del-sw');
      function val(){return bs.map(function(b){return latin(b.value).replace(/\D/g,'');}).join('');}
      function fill(i,t){t.split('').slice(0,4-i).forEach(function(ch,j){bs[i+j].value=ch;});bs[Math.min(3,i+t.length)].focus();}
      bs.forEach(function(b,i){
        b.addEventListener('input',function(){var v=latin(b.value).replace(/\D/g,'');b.value=v.slice(0,1);fmsg(f);if(v&&i<3)bs[i+1].focus();});
        b.addEventListener('paste',function(e){var t=latin((e.clipboardData||window.clipboardData).getData('text')||'').replace(/\D/g,'');if(t){e.preventDefault();fill(i,t);}});
        b.addEventListener('keydown',function(e){if(e.key==='Backspace'&&!b.value&&i>0){bs[i-1].value='';bs[i-1].focus();}});});
      clearInterval(tick);sp.textContent='0:30';tick=setInterval(function(){s--;sp.textContent=s>0?'0:'+('0'+s).slice(-2):'';if(s<=0){clearInterval(tick);re.disabled=false;}},1000);
      re.addEventListener('click',function(){send(re);});
      if(swb)swb.addEventListener('click',function(){kind=kind==='mobile'?'email':'mobile';send(swb);});
      $('del-no').addEventListener('click',idle);
      f.addEventListener('submit',function(e){e.preventDefault();var c=val(),btn=f.querySelector('.fb');if(c.length!==4){fmsg(f,A.del_need);bs[Math.min(3,c.length)].focus();return;}fmsg(f);
        if(DEMO){wait(null);return;}busy(btn,true);
        api(DR+'/verify',{method:'POST',auth:true,body:{request_type:RT,type:kind,code:c}}).then(function(){status(true);})
          .catch(function(e){busy(btn,false);if(gone(e))return;fmsg(f,e&&e.status===422?A.bad_code:errOf(e));var o=f.querySelector('.fotp');o.classList.add('shake');setTimeout(function(){o.classList.remove('shake');},500);
            bs.forEach(function(b){b.value='';});bs[0].focus();});});
      setTimeout(function(){bs[0].focus();},60);}
    function wait(at){clearInterval(tick);var n=left(at);box.className='fset-r fdel';
      box.innerHTML='<div class="fset-t fx"><h3>'+A.del_wait_h+'</h3><p>'+(n!=null?A.del_wait.replace('{d}',days(n)):A.del_wait0)+'</p><p class="fdel-b"><button class="fb" type="button" id="del-undo">'+A.undo+'</button></p><p class="ferr fmsg" role="alert"></p></div>';
      $('del-undo').addEventListener('click',function(){var b=$('del-undo');fmsg(box);if(DEMO){idle();return;}busy(b,true);
        api(DR+'/cancel',{method:'POST',auth:true,body:{request_type:RT}}).then(idle).catch(function(e){busy(b,false);if(!gone(e))fmsg(box,errOf(e));});});}
    function status(sure){if(DEMO){idle();return;}
      api(DR+'?request_type='+RT,{auth:true}).then(function(j){var r=j.data||{},q=r.data_request||r;if(q&&q.status==='pending')wait(q.execution_at);else if(sure)wait(null);else idle();})
        .catch(function(e){if(gone(e))return;if(sure)wait(null);else idle();});}
    me().then(function(u){U=u||{};var p=U.preferences,v=p&&p.notifications_enabled!=null?p.notifications_enabled:U.is_notifiable;on(v==null?true:!!v&&v!=='0');sw.disabled=false;}).catch(function(e){authFail(e);});
    status(false);}

  var CP=PAGE==='cart';
  function cpPaint(rows,n,sub,total,go){var it=$('cp-items'),side=$('cp-side'),bar=$('cp-bar');
    $('cp-n').textContent=n?'('+cartons(n)+')':'';
    if(!rows){it.innerHTML='<div class="fempty fx"><p>'+A.empty+'</p><a class="fb" href="'+HOME+'#order">'+A.shop+'</a></div>';side.hidden=true;bar.hidden=true;return;}
    it.innerHTML='<div class="fx" style="--i:1">'+rows+'</div>';side.hidden=false;bar.hidden=false;
    $('cp-sum').innerHTML='<div><dt>'+A.subtotal+'</dt><dd>'+money(sub)+'</dd></div><div><dt>'+A.delivery+'</dt><dd>'+A.free+'</dd></div><div class="ftot"><dt>'+A.total+'</dt><dd>'+money(total)+'</dd></div>';
    $('cp-bar-t').innerHTML=money(total);
    [].forEach.call(D.querySelectorAll('[data-cp-go]'),function(b){b.onclick=go;});}
  function stepper(q,min,max,attrs){return '<div class="fq"><span>'+A.qty+'</span><div class="fstep"><button type="button" data-cq="-1" '+attrs+' aria-label="'+L.fewer+'"'+(q<=min?' disabled':'')+'><svg viewBox="0 0 16 16"><path d="M3.5 8h9"/></svg></button>'+
    '<output>'+num(q)+'</output><button type="button" data-cq="1" '+attrs+' aria-label="'+L.more+'"'+(max&&q>=max?' disabled':'')+'><svg viewBox="0 0 16 16"><path d="M3.5 8h9M8 3.5v9"/></svg></button></div>'+
    '<button type="button" class="fl" data-cq="0" '+attrs+'>'+A.remove+'</button></div>';}
  function badge(n){var c=$('cart-count');if(c){c.textContent=num(n);c.hidden=!n;}store('mine.salla.n',n?String(n):null);}
  function cartSalla(){ready().then(function(){return quiet(function(){return salla.api.cart.details();});}).then(function(r){var c=r.data.cart||{},items=c.items||[],n=0;
      var sum=0,rows=items.map(function(it){var sz=sizeOf(it),lk=!sz&&limKey(it.product_id),p=sz&&CFG.products[sz],q=+it.quantity||0,cc=(p?p.cartons:1)*q,t=siteTotal(it,amount(it.total));n+=sz?cc:q;sum+=t;
        return itemRow(Object.assign({},it,{total:t}),stepper(sz?cc:q,sz?(p?p.cartons:1):1,lk?1:0,'data-item="'+esc(it.id)+'" data-q="'+q+'" data-u="'+(sz&&p?p.cartons:1)+'" data-note="'+esc(noteOf(it))+'"'));}).join('');
      badge(n);cpPaint(items.length?rows:'',n,sum,sum,function(){var m=$('cp-msg');m.textContent='';var oi=CFG.order_page&&orderItems(c);if(oi){toOrder(oi);return;}checkoutUrl().then(function(u){location.href=u;}).catch(function(){m.textContent=A.fail;});});
    }).catch(function(){$('cp-items').innerHTML='<p class="fempty">'+A.fail+'</p>';});}
  function cartLocal(){var c={};try{c=JSON.parse(localStorage.getItem('mine.cart.v3'))||{};}catch(e){}var n=0,sum=0,rows='',P=CFG.price||199;
    ['330','200'].forEach(function(sz){var k=c[sz]|0;if(!k)return;n+=k*12;sum+=k*P;
      rows+='<div class="fi">'+tile(null)+'<div class="fi-t"><b class="fbr">'+A.brand+'</b><span class="fn">'+cartons(k*12)+(lang==='ar'?'\u060c ':' \u00b7 ')+num(sz)+' '+L.ml+'</span>'+
        '<span class="fd">'+A.per.replace('{n}',num(PER[sz]))+'</span></div><span class="fp">'+money(k*P)+'</span></div>';});
    cpPaint(rows,n,sum,sum,function(){var b=$('cart-open');if(b)b.click();setTimeout(function(){var k=$('checkout');if(k&&!k.disabled)k.click();},120);});}
  if(CP){
    if(DEMO){var dsz=CFG.products['330'],dn=1;var paintDemo=function(){cpPaint(itemRow({product_id:dsz?dsz.id:0,quantity:dn,total:199*dn},stepper(12*dn,12,60,'data-demo')),12*dn,199*dn,199*dn,function(){});};paintDemo();
      $('cp-items').addEventListener('click',function(e){var b=e.target.closest('[data-cq]');if(!b)return;var d=+b.dataset.cq;dn=d?Math.max(1,Math.min(5,dn+d)):1;paintDemo();});}
    else if(CFG.live){cartSalla();
      $('cp-items').addEventListener('click',function(e){var b=e.target.closest('[data-cq]');if(!b||b.disabled)return;var d=+b.dataset.cq,q=+b.dataset.q,id=b.dataset.item,nq=d?q+d:0;
        $('cp-items').classList.add('ld');
        ready().then(function(){return nq>0?quiet(function(){return salla.cart.updateItem(withNote({id:id,quantity:nq},b.dataset.note));}):quiet(function(){return salla.cart.deleteItem(id);});})
          .then(cartSalla).catch(function(){$('cp-msg').textContent=L.max;}).then(function(){$('cp-items').classList.remove('ld');});});}
    else cartLocal();
  }

  if(PAGE==='thanks'){
    var oid=(location.search.match(/[?&](?:order|id)=([^&]+)/)||[])[1];oid=oid&&decodeURIComponent(oid);
    if(DEMO)oid=oid||String(DM.orders[0].id);
    if(oid)$('ty-follow').href=orderHref(oid);
    var paintTy=function(o){var meta=$('ty-meta'),ref=pick(o,['reference_id','reference','id'])||oid,d=pick(o,['date','created_at','created']);
      var mh='<div><dt>'+A.ord_no+'</dt><dd><bdi dir="ltr">#'+esc(ref)+'</bdi></dd></div>'+(d?'<div><dt>'+A.date+'</dt><dd>'+when(d)+'</dd></div>':'');
      if(o.items){$('ty-more').innerHTML='<div class="fx" style="--i:2">'+track(0,when(d,1))+'</div>';
        $('ty-in').innerHTML='<dl class="fmeta">'+mh+'</dl>'+blocks(o)+(o.items||[]).map(function(it){return itemRow(it);}).join('')+sums(o);$('ty-det').hidden=false;}
      else{meta.innerHTML=mh;meta.hidden=false;}};
    if(DEMO){var o0=JSON.parse(JSON.stringify(DM.orders[0]));o0.status={slug:'pending',name:''};o0.date=new Date().toISOString();paintTy(o0);
      $('ty-h').textContent=A.ty_hn.replace('{n}',DM.user.first_name);}
    else if(oid){if(store(TOKEN)){api('orders/'+encodeURIComponent(oid),{auth:true}).then(function(j){paintTy((j.data&&j.data.order)||j.data||{});}).catch(function(){paintTy({});});
        me().then(function(u){if(u&&u.first_name)$('ty-h').textContent=A.ty_hn.replace('{n}',u.first_name);}).catch(function(){});}
      else paintTy({});}
    return;
  }
  if(CP)return;

  if(DEMO&&/[?&]demo=signin/.test(location.search)){showIn();return;}
  if(DEMO||store(TOKEN)){if(IN)IN.hidden=true;if(ON)ON.hidden=false;view();}else showIn();
  window.MINE_ACCOUNT={view:view,signedOut:signedOut};
})();
