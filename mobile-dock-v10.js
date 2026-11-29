'use strict';
// Demo data adapter; replace with production data and router.
const wire=[{"id":"1481","cat":"মধ্যপ্রাচ্য","tags":["প্রধান শিরোনাম","এশিয়া","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T13:00:13","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1481.webp","title":"যুদ্ধ বন্ধে সৌদি আরবের কাছে ৫১ বিলিয়ন ডলার ক্ষতিপূরণ ও স্বীকৃতি চায় হুথিরা"},{"id":"1463","cat":"নির্বাচন","tags":["নির্বাচন"],"date":"2026-11-04T19:18:08","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1463.webp","title":"মধ্যবর্তী নির্বাচনে ট্রাম্পের দলের ভরাডুবি, কংগ্রেসের উভয় কক্ষের নিয়ন্ত্রণ নিল ডেমোক্র্যাটরা"},{"id":"1487","cat":"বিশ্ব","tags":["প্রধান শিরোনাম","বিশ্ব","আন্তর্জাতিক"],"date":"2026-11-05T16:15:21","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1487.webp","title":"ইরান যুদ্ধ চালিয়ে যেতে ট্রাম্পকে চাপ দিচ্ছেন হেগসেথ, শান্তি আলোচনার পক্ষে ভ্যান্স-রুবিও"},{"id":"1484","cat":"মধ্যপ্রাচ্য","tags":["প্রধান শিরোনাম","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T14:45:16","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1484.webp","title":"মধ্যবর্তী নির্বাচনের আগে ইরানে গোপনে হামলা চালায় যুক্তরাষ্ট্র"},{"id":"1483","cat":"আমেরিকা","tags":["প্রধান শিরোনাম","আমেরিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T14:15:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1483.webp","title":"ইরানের সঙ্গে যুদ্ধ বন্ধে সমঝোতার জন্য ট্রাম্পকে চাপ দিচ্ছেন জেডি ভ্যান্স"},{"id":"1480","cat":"এশিয়া","tags":["প্রধান শিরোনাম","এশিয়া","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T12:45:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1480.webp","title":"হিমালয় সীমান্তে ভারত-চীন উত্তেজনা, নতুন করে মুখোমুখি দুই দেশের সেনারা"},{"id":"1478","cat":"বিশ্ব","tags":["প্রধান শিরোনাম","বিশ্ব","আন্তর্জাতিক"],"date":"2026-11-05T10:45:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1478.webp","title":"ইরানকে সহায়তার অভিযোগে ভারত ও তুরস্কের ব্যক্তি-প্রতিষ্ঠানের ওপর মার্কিন নিষেধাজ্ঞা"},{"id":"1476","cat":"আমেরিকা","tags":["প্রধান শিরোনাম","আমেরিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T08:45:16","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1476.webp","title":"নির্বাহী ক্ষমতা বাড়িয়ে এজেন্ডা বাস্তবায়নে প্রস্তুত ট্রাম্প"},{"id":"1488","cat":"আমেরিকা","tags":["প্রধান শিরোনাম","আমেরিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T16:45:17","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1488.webp","title":"ট্রাম্পের ওপর ক্ষুব্ধ সমর্থকদের দলে টানতে নতুন রাজনৈতিক জোট গড়ছেন জেডি ভ্যান্স"},{"id":"1486","cat":"বিশ্ব","tags":["প্রধান শিরোনাম","বিশ্ব","আন্তর্জাতিক"],"date":"2026-11-05T15:45:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1486.webp","title":"ইরান নিয়ে নতুন সিদ্ধান্তের অপেক্ষায় ট্রাম্প, সামরিক হামলা নাকি কূটনৈতিক সমাধান?"},{"id":"1485","cat":"মধ্যপ্রাচ্য","tags":["প্রধান শিরোনাম","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T15:15:15","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1485.webp","title":"ইরানের বিরুদ্ধে ফের বড় সামরিক হামলার প্রস্তুতি নিচ্ছে যুক্তরাষ্ট্র"},{"id":"1482","cat":"বিশ্ব","tags":["প্রধান শিরোনাম","বিশ্ব","আন্তর্জাতিক"],"date":"2026-11-05T13:30:17","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1482.webp","title":"যুক্তরাষ্ট্রে ডেমোক্র্যাটদের প্রত্যাবর্তনে ইউক্রেনের সহায়তা বাড়ার আশা করছেন জেলেনস্কি"},{"id":"1477","cat":"আমেরিকা","tags":["প্রধান শিরোনাম","আমেরিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T09:45:16","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1477.webp","title":"নিজের উত্তরসূরি নিয়ে ভাবছেন ট্রাম্প, আলোচনায় ভ্যান্স ও রুবিও"},{"id":"1473","cat":"ইউরোপ","tags":["প্রধান শিরোনাম","ইউরোপ","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T04:15:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1473.webp","title":"ফ্রান্সের একাধিক ব্লাড ব্যাংকে সাইবার হামলা"},{"id":"1468","cat":"প্রযুক্তি","tags":["প্রযুক্তি"],"date":"2026-11-05T00:08:36","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1468.webp","title":"স্কুলে এআই নিষিদ্ধ করলে গুগল সার্চও ব্যবহার করতে পারবে না শিক্ষার্থীরা"},{"id":"1465","cat":"আফ্রিকা","tags":["আফ্রিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-04T19:31:27","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1465.webp","title":"সোমালিল্যান্ডে ইসরায়েলি রাষ্ট্রদূত নিয়োগ ও কূটনৈতিক তৎপরতা"},{"id":"1459","cat":"প্রতিরক্ষা","tags":["প্রধান শিরোনাম","প্রতিরক্ষা"],"date":"2026-11-04T11:30:15","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1459.webp","title":"নিজস্ব প্রযুক্তিতে আকাশ থেকে আকাশে নিক্ষেপযোগ্য ক্ষেপণাস্ত্রের প্রথম পরীক্ষামূলক উড্ডয়ন চালাল পাকিস্তান"},{"id":"1458","cat":"মধ্যপ্রাচ্য","tags":["মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-04T06:44:19","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1458.webp","title":"২০০৩ সালে ইরাক, এবার কি ইরান? ইরানের বিরুদ্ধে রাসায়নিক অস্ত্রের অভিযোগ তুলছে ইজরাইল"},{"id":"1456","cat":"মধ্যপ্রাচ্য","tags":["প্রধান শিরোনাম","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-03T22:45:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1456.webp","title":"পারমাণবিক হামলার আশঙ্কায় নাগরিকদের জন্য জরুরি নির্দেশনা প্রচার করছে ইরান"},{"id":"1455","cat":"খেলা","tags":["খেলা"],"date":"2026-11-03T22:16:38","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1455.webp","title":"নিরাপত্তা শঙ্কায় পেছালো সৌদি আরবে অনুষ্ঠেয় ২০২৭ এশিয়ান কাপ"},{"id":"1454","cat":"ইউরোপ","tags":["ইউরোপ","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-03T22:13:50","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1454.webp","title":"নিজেদের কারাগারে আন্তর্জাতিক নজরদারির পথ বন্ধ করল রাশিয়া"},{"id":"1450","cat":"এশিয়া","tags":["প্রধান শিরোনাম","এশিয়া","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-03T14:15:17","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1450.webp","title":"চীনে ৫০টি খনির সমপরিমাণ সোনাসহ আরও গুরুত্বপূর্ণ খনিজের সন্ধান"},{"id":"1443","cat":"মধ্যপ্রাচ্য","tags":["প্রধান শিরোনাম","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-03T13:30:15","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1443.webp","title":"হরমুজ প্রণালি খুলতে আগে ইরানের শর্ত মানতে হবে, যুক্তরাষ্ট্রের সঙ্গে চুক্তি এখনো বহুদূর: তেহরান"},{"id":"1438","cat":"প্রযুক্তি","tags":["প্রধান শিরোনাম","প্রযুক্তি"],"date":"2026-11-03T05:15:16","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1438.webp","title":"স্টারলিংক স্যাটেলাইটে হস্তক্ষেপের প্রযুক্তি তৈরি করেছে চীন"},{"id":"1433","cat":"ইউরোপ","tags":["প্রধান শিরোনাম","ইউরোপ","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-03T00:15:12","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1433.webp","title":"পদত্যাগ করতে চান বেলজিয়ামের প্রধানমন্ত্রী, সায় দেননি রাজা"},{"id":"1429","cat":"প্রযুক্তি","tags":["প্রধান শিরোনাম","প্রযুক্তি"],"date":"2026-11-02T17:45:13","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1429.webp","title":"মানুষের তদারকি ছাড়াই কাজ করতে সক্ষম ‘সুপার এজেন্ট’ আনছে চীনের ডিপসিক"},{"id":"1413","cat":"আমেরিকা","tags":["আমেরিকা","বিশেষ","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-01T14:47:40","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1413.webp","title":"ট্রাম্পের নীতিতে মার্কিন বৈজ্ঞানিক গবেষণা ও সামরিক আধিপত্য হুমকির মুখে"},{"id":"1393","cat":"আফ্রিকা","tags":["প্রধান শিরোনাম","আফ্রিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-31T00:15:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1393.webp","title":"বিদ্রোহী গোষ্ঠীতে ভাঙন, সুদানের সেনাবাহিনীতে যোগ দিলেন শীর্ষ RSF কমান্ডার"},{"id":"1376","cat":"আফ্রিকা","tags":["আফ্রিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-28T20:37:37","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1376.webp","title":"রাশিয়ার কাছ থেকে ১২টি Su-35 যুদ্ধবিমান পেল ইথিওপিয়া"},{"id":"1366","cat":"খেলা","tags":["খেলা"],"date":"2026-10-28T00:22:52","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1366.webp","title":"মাও সেতুংকে নিয়ে ব্যঙ্গাত্মক মন্তব্যের জেরে ক্ষমা চাইলো এমবাপ্পে"},{"id":"1352","cat":"প্রতিরক্ষা","tags":["প্রতিরক্ষা"],"date":"2026-10-26T19:05:26","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1352.webp","title":"ইউরোপ জুড়ে পারমাণবিক সক্ষমতার যুদ্ধবিমান মোতায়েন করবে ফ্রান্স"},{"id":"1347","cat":"বিশ্লেষণ","tags":["বিশ্লেষণ"],"date":"2026-10-26T13:17:53","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1347.webp","title":"মার্কিন নিষেধাজ্ঞায় পড়তে পারে ইসরায়েল, আশঙ্কা নেতানিয়াহুর"},{"id":"1337","cat":"প্রতিরক্ষা","tags":["প্রতিরক্ষা"],"date":"2026-10-25T06:42:26","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1337.webp","title":"১০ বছরে ১ কোটি কামিকাজে ড্রোন তৈরি করবে তুরস্ক"},{"id":"1325","cat":"প্রযুক্তি","tags":["প্রযুক্তি","বিশেষ"],"date":"2026-10-24T06:44:24","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1325.webp","title":"জিন বদলে উন্নত সামরিক কুকুর তৈরি করবে যুক্তরাষ্ট্র।"},{"id":"1318","cat":"বিশ্লেষণ","tags":["বিশ্লেষণ"],"date":"2026-10-23T19:56:47","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1318.webp","title":"যুদ্ধ ও অর্থনৈতিক চাপে সৌদি যুবরাজ, দূরে সরে যাচ্ছে ২০৩০ সালের স্বপ্ন"},{"id":"1254","cat":"বিশেষ","tags":["বিশেষ"],"date":"2026-10-20T14:46:53","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1254.webp","title":"রম্য রচনা - ট্রাম্প ও জেলেন্সকি যেভাবে ঝগড়া করেন!"},{"id":"1237","cat":"প্রযুক্তি","tags":["প্রযুক্তি","বিশেষ"],"date":"2026-10-18T19:41:15","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1237.webp","title":"২০৪৫ সালের মধ্যে মহাকাশে বসবাস করবে লাখ লাখ মানুষ: জেফ বেজোস"},{"id":"1231","cat":"বাংলাদেশ","tags":["বাংলাদেশ","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-18T06:58:54","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1231.webp","title":"সৌদি আরবে ২ বাংলাদেশীকে কি শুধু চুমাচুমির কারণে ফাঁসি দেয়া হয়?"},{"id":"1212","cat":"প্রতিরক্ষা","tags":["অর্থনীতি","প্রতিরক্ষা"],"date":"2026-10-16T20:22:08","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1212.webp","title":"২০২৭ সালে অস্ত্র ও গোলাবারুদ কেনায় ২২৯ শতাংশ বরাদ্দ বাড়াচ্ছে তুরস্ক"},{"id":"1182","cat":"বাংলাদেশ","tags":["বাংলাদেশ"],"date":"2026-10-15T12:20:27","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1182.webp","title":"মক্কায় অনৈতিক কাজের দায়ে দুই বাংলাদেশির মৃত্যুদণ্ড"},{"id":"1175","cat":"আমেরিকা","tags":["আমেরিকা","ব্যবসা","বিশেষ","আন্তর্জাতিক","বিশ্ব","অর্থনীতি"],"date":"2026-10-15T10:45:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1175.webp","title":"নিউইয়র্ক শেয়ার বাজারে বড় পতন, মুদ্রাস্ফীতির প্রভাবে সূচক কমেছে"},{"id":"1157","cat":"ইউরোপ","tags":["অর্থনীতি","ইউরোপ","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-14T11:55:11","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1157.webp","title":"গ্রিনল্যান্ডে ব্যাপক তেল, গ্যাস ও খনিজ অনুসন্ধানের ঘোষণা ট্রাম্পের"},{"id":"1147","cat":"এআই","tags":["প্রধান শিরোনাম","প্রযুক্তি","প্রতিরক্ষা","এআই"],"date":"2026-10-13T23:45:24","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1147.webp","title":"এআই-নিয়ন্ত্রিত ‘মশা’ ড্রোনের ঝাঁকবদ্ধ হামলার পরীক্ষা চালাল তুরস্ক"},{"id":"1135","cat":"এআই","tags":["এআই","প্রযুক্তি"],"date":"2026-10-13T14:20:02","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1135.webp","title":"ওপেনএআই ও গুগলকে টেক্কা দিতে মেটা নিয়ে এল নতুন দুই এআই মডেল"},{"id":"1126","cat":"অর্থনীতি","tags":["প্রধান শিরোনাম","বিশ্ব","অর্থনীতি","আন্তর্জাতিক"],"date":"2026-10-13T02:15:26","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1126.webp","title":"তেলের দাম ৯০ ডলারে নামার পূর্বাভাস দিলো গোল্ডম্যান স্যাকস"},{"id":"1114","cat":"বিশ্লেষণ","tags":["মধ্যপ্রাচ্য","বিশ্লেষণ","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-12T12:08:44","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1114.webp","title":"ইরানপন্থী হুথিদের হামলায় চাপে সৌদি যুবরাজ মোহাম্মদ বিন সালমান"},{"id":"1111","cat":"এআই","tags":["অর্থনীতি","এআই","প্রযুক্তি"],"date":"2026-10-12T05:48:44","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1111.webp","title":"এআই মডেলের কেনাবেচায় গড়ে উঠছে নতুন বাজার"},{"id":"1109","cat":"বিশ্লেষণ","tags":["অর্থনীতি","বিশ্লেষণ","এশিয়া","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-12T05:39:24","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1109.webp","title":"তেলের বাজার সামলাতে চীনের চতুর কৌশলের খেসারত"},{"id":"1102","cat":"এআই","tags":["প্রযুক্তি","আমেরিকা","এআই","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-12T05:09:56","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1102.webp","title":"কৃত্রিম বুদ্ধিমত্তা নিয়ে ট্রাম্পের কৌশল কেন টেকসই নয়"},{"id":"1081","cat":"মতামত","tags":["মতামত","আমেরিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-11T03:30:26","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1081.webp","title":"যুক্তরাষ্ট্রে মৃত্যুদণ্ড সরাসরি সম্প্রচারের পরিকল্পনা: মুসলিম বিদ্বেষের রাজনৈতিক বহিঃপ্রকাশ"},{"id":"1080","cat":"মতামত","tags":["মতামত"],"date":"2026-10-11T02:19:49","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1080.webp","title":"ইরানের জয়ের কৌশল: মধ্যপ্রাচ্যে বৃহৎ শক্তি হয়ে ওঠার লড়াই"},{"id":"1056","cat":"সংস্কৃতি","tags":["প্রধান শিরোনাম","সংস্কৃতি"],"date":"2026-10-09T19:45:45","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1056.webp","title":"১৩ বছর পর খুলে দেওয়া হলো সিরিয়ার ঐতিহাসিক উমাইয়া মসজিদ"},{"id":"1052","cat":"বাংলাদেশ","tags":["প্রযুক্তি","অর্থনীতি","বাংলাদেশ","ফিচার","ব্যবসা"],"date":"2026-10-09T15:54:52","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1052.webp","title":"বাংলাদেশে হাইব্রিড গাড়ির কারখানা স্থাপনের পরিকল্পনা টয়োটার"},{"id":"1042","cat":"মতামত","tags":["মতামত","প্রযুক্তি","অর্থনীতি"],"date":"2026-10-09T02:35:21","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1042.webp","title":"মার্কিন যুক্তরাষ্ট্রে ভারতীয় ‘ভিসা সিন্ডিকেট’, দিল্লীর জন্য শিক্ষা কী"},{"id":"1037","cat":"এক্সপ্লেইনার","tags":["এক্সপ্লেইনার","আমেরিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-08T14:44:59","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1037.webp","title":"সিআইএ কর্মকর্তার ২০ কোটি ডলারের জালিয়াতি, বাড়িতে মিলল ২৯৮টি সোনার বার"},{"id":"1031","cat":"মতামত","tags":["বিশ্ব","মতামত","এশিয়া","আন্তর্জাতিক"],"date":"2026-10-08T10:56:08","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1031.webp","title":"ভারত–যুক্তরাষ্ট্রের সম্পর্কে আস্থার ফাটল, নতুন সমীকরণে চীন"},{"id":"1008","cat":"খেলা","tags":["প্রধান শিরোনাম","খেলা"],"date":"2026-10-07T14:00:50","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1008.webp","title":"বিদায় মেসি: আর্জেন্টিনা ফুটবল দলের সঙ্গে আবেগঘন মুহূর্ত"},{"id":"1004","cat":"এক্সপ্লেইনার","tags":["প্রধান শিরোনাম","বিশ্ব","এক্সপ্লেইনার","আন্তর্জাতিক"],"date":"2026-10-07T12:24:34","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1004.webp","title":"এক্সপ্লেইনার: সিরিয়ায় সশস্ত্র গোষ্ঠীগুলোকে কীভাবে রাষ্ট্রীয় নিয়ন্ত্রণে আনলেন আল শারা"},{"id":"966","cat":"এক্সপ্লেইনার","tags":["প্রধান শিরোনাম","মধ্যপ্রাচ্য","এক্সপ্লেইনার","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-06T00:31:12","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-966.webp","title":"নিজস্ব স্যাটেলাইট-ম্যাপ ও নেভিগেশন ব্যবস্থা গড়ছে ইরান, কমাতে চায় বিদেশি নির্ভরতা"},{"id":"960","cat":"বাংলাদেশ","tags":["বাংলাদেশ","সংস্কৃতি"],"date":"2026-10-05T21:09:47","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-960.webp","title":"পূর্ণ বৃত্তিতে তুরস্কের কোরআন কোর্সে ৭ বাংলাদেশি নারী"},{"id":"896","cat":"বিশেষ","tags":["প্রধান শিরোনাম","বিশেষ"],"date":"2026-10-03T00:15:40","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-896.webp","title":"হুথিদের বিরুদ্ধে বড় ধরনের হামলার প্রস্তুতি নিচ্ছে সৌদি আরব"},{"id":"859","cat":"সংস্কৃতি","tags":["প্রধান শিরোনাম","রাজনীতি","প্রতিরক্ষা","সংস্কৃতি"],"date":"2026-10-01T10:55:09","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-859.webp","title":"বিশ্বাসের বর্ম: পেন্টাগনের ধর্মীয় নীতি কি বড় কোন যুদ্ধ প্রস্তুতির অংশ?"},{"id":"672","cat":"খেলা","tags":["খেলা","এশিয়া","আন্তর্জাতিক","বিশ্ব"],"date":"2026-09-23T04:45:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-672.webp","title":"জাপানে রাজনৈতিক আশ্রয় চাইছেন উত্তর কোরিয়ার দুই খেলোয়াড়"},{"id":"565","cat":"বিশেষ","tags":["প্রধান শিরোনাম","বিশেষ"],"date":"2026-09-18T19:11:26","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-565.webp","title":"ইসরায়েল-সংশ্লিষ্ট বিশাল আন্তর্জাতিক প্রতারক চক্র গুড়িয়ে দিল তুরস্ক।"}].sort((a,b)=>b.date.localeCompare(a.date));
const icons={  dockFeed:'<circle cx="5" cy="19" r="1.5"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/>',
  dockWorld:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  dockTop:'<circle cx="12" cy="12" r="2"/><path d="M7.8 8a6 6 0 0 0 0 8m8.4-8a6 6 0 0 1 0 8M4.7 5a10 10 0 0 0 0 14M19.3 5a10 10 0 0 1 0 14"/>',
  dockAnalysis:'<path d="M11 3a9 9 0 1 0 10 10H11V3Zm3 0v7h7a9 9 0 0 0-7-7Z"/>',
  dockDefense:'<path d="M5 4h14l2 6-9 11-9-11 2-6Zm4 6 3 3 3-3"/>',
 search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h12"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',};
function icon(name){return '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>'}
const safe=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const bn=n=>Number(n).toLocaleString('bn-BD',{useGrouping:false});
const date=n=>new Date(n.date+'+06:00').toLocaleDateString('bn-BD',{day:'numeric',month:'long',timeZone:'Asia/Dhaka'});
const clock=n=>new Date(n.date+'+06:00').toLocaleTimeString('bn-BD',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Dhaka'});
const select=tag=>wire.filter(n=>n.cat===tag||n.tags.includes(tag));
const popularStories=()=>wire.slice(0,7).reverse();
const readComments=id=>wire.slice(0,3).some(n=>n.id===id)?[{replies:[]}]:[];
const url=(page,param='')=>'#'+page+(param?'/'+encodeURIComponent(param):'');
function pageState(){const p=location.hash.slice(1).split('/');try{return [p[0]||'home',decodeURIComponent(p.slice(1).join('/'))]}catch{return ['home','']}}


const dockSections = [
  {route:'home', label:'ফিড', icon:'dockFeed'},
  {route:'section', section:'বিশ্ব', label:'আন্তর্জাতিক', icon:'dockWorld', layout:'compact', limit:5, chips:['আন্তর্জাতিক','আমেরিকা','এশিয়া','ইউরোপ','আফ্রিকা']},
  {route:'latest', label:'শীর্ষ সংবাদ', icon:'dockTop', layout:'ranked', limit:7, chips:['সর্বশেষ','সবচেয়ে পঠিত','সবচেয়ে আলোচিত']},
  {route:'section', section:'বিশ্লেষণ', label:'বিশ্লেষণ', icon:'dockAnalysis', layout:'compact', limit:6, chips:['বিশ্লেষণ','মতামত','এক্সপ্লেইনার']},
  {route:'section', section:'প্রতিরক্ষা', label:'সামরিক', icon:'dockDefense', layout:'compact', chips:[]}
];
const dockMedia = matchMedia('(max-width: 700px)');
const dockMotion = matchMedia('(prefers-reduced-motion: reduce)');
let dockActive = -1, dockChip = 0, dockExpanded = false;
let dockOpen = false, dockClosing = false, dockHistoryPending = false;
let dockResize, dockHideTimer, dockScrollY = 0;

function mobileDock(page,param) {
  const tabs = dockSections.map(({route,section,label,icon:symbol}, index)=>{
    const current=dockActive<0 ? page===route&&(!section||param===section) : index===dockActive;
    return '<a data-dock-tab="'+index+'" '+(index===0?'':'aria-controls="dock-sheet" aria-expanded="false" ')+'href="'+url(route,section)+'"'+(current?' aria-current="page"':'')+'><span class="mobileDockIcon">'+icon(symbol)+'</span><span>'+label+'</span></a>';
  }).join('');
  return `<div id="dock-layer">
    <div class="dockScrim" data-dock-close hidden aria-hidden="true"></div>
    <section class="dockSheet" id="dock-sheet" hidden>
      <h2 class="dockSheetTitle" id="dock-title"></h2>
      <button type="button" class="dockClose" data-dock-close aria-label="বন্ধ করুন">${icon('close')}</button>
      <button type="button" class="dockHandle" aria-label="শিট বড় করুন" aria-expanded="false"><span></span></button>
      <div class="dockChips" role="group" aria-label="খবরের ধরন"></div>
      <div class="dockStories"></div>
      <div class="dockActions"><a class="dockMore"></a></div>
    </section>
    <nav class="mobileDock" aria-label="প্রধান বিভাগ">${tabs}</nav>
  </div>`;
}

function dockNews(index,chip) {
  const tag = dockSections[index].chips[chip];
  if (index===2 && chip===1) return popularStories();
  if (index===2 && chip===2) {
    return wire.map(item=>({item, count:readComments(item.id).reduce((total,c)=>total+1+(c.replies?.length||0),0)}))
      .filter(entry=>entry.count>0).sort((a,b)=>b.count-a.count).map(entry=>entry.item);
  }
  if (index===3) return select(tag);
  if (index===4) return select('প্রতিরক্ষা');
  if (tag==='সব' || index===2) return wire;
  return select(tag);
}

function dockRelativeTime(item,now=Date.now()){
  const raw=String(item.date||'');
  const stamp=Date.parse(/(?:Z|[+-]\d\d:\d\d)$/.test(raw)?raw:raw+'+06:00');
  if(!Number.isFinite(stamp))return '';
  const mins=Math.max(0,Math.floor((now-stamp)/60000));
  if(mins<1)return 'এইমাত্র';
  if(mins<60)return bn(mins)+' মিনিট আগে';
  const hours=Math.floor(mins/60);
  if(hours<24)return bn(hours)+' ঘণ্টা আগে';
  return bn(Math.floor(hours/24))+' দিন আগে';
}
/* Directional chip transition: international and top news only. */
const dockChipTransitions=new WeakMap();
function cancelDockChipSlide(list){if(list)dockChipTransitions.get(list)?.();}
function slideDockChip(list,render,direction,reduced){
  cancelDockChipSlide(list);
  const old=list.firstElementChild;
  if(!old||reduced||typeof old.animate!=='function'){render();return}
  const listBox=list.getBoundingClientRect(),oldBox=old.getBoundingClientRect();
  render();
  const next=list.firstElementChild;
  if(!next)return;
  old.classList.add('dockChipSettled','dockChipOutgoing');
  next.classList.add('dockChipSettled');
  old.setAttribute('aria-hidden','true');old.inert=true;
  old.style.left=(oldBox.left-listBox.left-list.clientLeft)+'px';
  old.style.top=(oldBox.top-listBox.top-list.clientTop)+'px';
  old.style.width=oldBox.width+'px';
  list.append(old);
  const opt={duration:380,easing:'cubic-bezier(.3,.7,.2,1)'};
  const enter=next.animate([{transform:`translateX(${direction*100}%)`},{transform:'translateX(0)'}],opt);
  const exit=old.animate([{transform:'translateX(0)'},{transform:`translateX(${-direction*100}%)`}],opt);
  const finish=()=>{enter.onfinish=null;enter.cancel();exit.cancel();old.remove();dockChipTransitions.delete(list)};
  dockChipTransitions.set(list,finish);enter.onfinish=finish;
}

function renderDockStories() {
  const section = dockSections[dockActive];
  const list = document.querySelector('.dockStories');
  cancelDockChipSlide(list);
  const ranked = section.layout==='ranked';
  const items = dockNews(dockActive,dockChip).slice(0,section.limit ?? (section.layout ? wire.length : 6));
  const rows = items.map((item,index)=>{
    const lead = !section.layout && index===0;
    const picture = ranked
      ? `<span class="dockRank" aria-hidden="true">${bn(index+1)}</span>`
      : `<img src="${safe(item.image)}" alt="" loading="${index===0?'eager':'lazy'}">`;
    return `<a class="dockStory${lead?' dockLead':''}" href="${url('article',item.id)}" style="--enter-delay:${140+index*40}ms">
      ${picture}<div><h3>${safe(item.title)}</h3><time>${dockRelativeTime(item)}</time></div></a>`;
  }).join('');
  const target = dockActive===3 && dockChip>0 ? section.chips[dockChip] : section.section;
  list.innerHTML = (rows ? `<div class="dockStoryGroup${ranked?' dockRanked':''}">${rows}</div>` : '<p class="dockEmpty">এই বিভাগে এখনো কোনো খবর নেই।</p>');
  const moreLink = document.querySelector('.dockActions .dockMore');
  moreLink.href = url(section.route,target);
  moreLink.textContent = (ranked?'সব সর্বশেষ দেখুন':'সব দেখুন') + ' ›';
  list.scrollTop = 0;
  list.querySelectorAll('img').forEach(img=>{img.onerror=()=>{img.onerror=null;img.style.visibility='hidden'}});
}

function renderDockSection() {
  const section = dockSections[dockActive];
  document.getElementById('dock-title').textContent=section.label;
  const chips=document.querySelector('.dockChips');
  chips.innerHTML=section.chips.map((label,i)=>`<button type="button" data-dock-chip="${i}" aria-pressed="${i===0}">${label}</button>`).join('');
  chips.hidden=section.chips.length===0;
  chips.scrollLeft=0;
  document.querySelectorAll('[data-dock-tab]').forEach((tab,i)=>{
    const active=i===dockActive;
    if (i!==0) tab.setAttribute('aria-expanded',String(active));
    if(active) tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
  });
  renderDockStories();
}

function setDockBackgroundInert(inert) {
  document.getElementById('preview').inert=inert;
}

function openDock(index) {
  if (dockClosing || dockHistoryPending) return;
  if (dockOpen && dockActive===index) { closeDock(); return; }
  dockActive=index;
  dockChip=0;
  renderDockSection();
  if (dockOpen) return;

  history.pushState({...history.state, ilhamDock:true},'');
  dockOpen=true;
  dockScrollY=window.scrollY;
  document.body.style.setProperty('--dock-scroll',`-${dockScrollY}px`);
  document.body.classList.add('dockLocked');
  setDockBackgroundInert(true);

  // Include the dock in the modal so its tabs remain keyboard accessible.
  const layer=document.getElementById('dock-layer');
  layer.setAttribute('role','dialog');
  layer.setAttribute('aria-modal','true');
  layer.setAttribute('aria-labelledby','dock-title');
  layer.querySelectorAll(':scope > [hidden]').forEach(el=>{el.hidden=false;});
  layer.classList.add('is-open');
  layer.querySelector('.dockClose').focus({preventScroll:true});
}

function finishDockClose(restoreFocus=true) {
  cancelDockChipSlide(document.querySelector('.dockStories'));
  clearTimeout(dockHideTimer);
  dockResize?.cancel();
  dockResize=null;
  dockClosing=false;
  dockExpanded=false;
  const layer=document.getElementById('dock-layer');
  if (layer) {
    layer.classList.remove('is-closing','is-open');
    layer.removeAttribute('role');
    layer.removeAttribute('aria-modal');
    layer.removeAttribute('aria-labelledby');
    layer.querySelector('.dockScrim').hidden=true;
    const sheet=layer.querySelector('.dockSheet');
    sheet.hidden=true;
    sheet.classList.remove('is-expanded');
    const handle=sheet.querySelector('.dockHandle');
    handle.setAttribute('aria-expanded','false');
    handle.setAttribute('aria-label','শিট বড় করুন');
    layer.querySelectorAll('[data-dock-tab][aria-expanded]').forEach(tab=>tab.setAttribute('aria-expanded','false'));
  }
  setDockBackgroundInert(false);
  document.body.classList.remove('dockLocked');
  document.body.style.removeProperty('--dock-scroll');
  window.scrollTo(0,dockScrollY);
  if (restoreFocus) layer?.querySelector(`[data-dock-tab="${dockActive}"]`)?.focus({preventScroll:true});
}

function closeDock({fromHistory=false,destination}={}) {
  if (!dockOpen) return;
  dockOpen=false;
  dockClosing=true;
  const layer=document.getElementById('dock-layer');
  if(destination) {
    finishDockClose(false);
    if (destination===location.hash) {
      history.back();
    } else {
      location.replace(destination);
    }
    return;
  }
  if (!fromHistory && history.state?.ilhamDock) {
    dockHistoryPending=true;
    history.back();
  }
  dockResize?.cancel();
  layer.classList.add('is-closing');
  layer.classList.remove('is-open');
  dockHideTimer=setTimeout(finishDockClose,dockMotion.matches?10:240);
}

function toggleDockHeight() {
  if (dockResize || !dockOpen) return;
  const sheet=document.querySelector('.dockSheet');
  const handle=sheet.querySelector('.dockHandle');
  const isExpanding=!dockExpanded;
  const oldTop=sheet.getBoundingClientRect().top;
  sheet.classList.toggle('is-expanded',isExpanding);
  const distance=Math.abs(oldTop-sheet.getBoundingClientRect().top);
  if (!isExpanding) sheet.classList.add('is-expanded');
  dockExpanded=isExpanding;
  handle.setAttribute('aria-expanded',String(dockExpanded));
  handle.setAttribute('aria-label',dockExpanded?'শিট ছোট করুন':'শিট বড় করুন');
  dockResize=sheet.animate(isExpanding ? [{transform:`translateY(${distance}px)`},{transform:'translateY(0)'}] : [{transform:'translateY(0)'},{transform:`translateY(${distance}px)`}],{
    duration:dockMotion.matches?10:320,easing:'cubic-bezier(.3,.8,.3,1)'
  });
  dockResize.onfinish=()=>{
    sheet.classList.toggle('is-expanded',dockExpanded);
    dockResize=null;
  };
}

window.addEventListener('popstate',()=>{
  dockHistoryPending=false;
  if (dockOpen && !history.state?.ilhamDock) closeDock({fromHistory:true});
  else if (!dockOpen && history.state?.ilhamDock) history.back();
});
dockMedia.addEventListener('change',event=>{if(!event.matches) closeDock();});

document.addEventListener('keydown',event=>{
  if(!dockOpen) return;
  if(event.key==='Escape'){
    event.preventDefault();
    closeDock();
  }
  if(event.key!=='Tab') return;
  const stops=[...document.querySelectorAll('#dock-layer button, #dock-layer a')].filter(el=>!el.closest('[hidden],[inert]'));
  const index=stops.indexOf(document.activeElement);
  if(index<0 || (event.shiftKey?index===0:index===stops.length-1)){
    event.preventDefault();
    stops[event.shiftKey?stops.length-1:0]?.focus();
  }
});

document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-dock-tab]');
  if(trigger && dockMedia.matches){
    event.preventDefault();
    const index=Number(trigger.dataset.dockTab);
    if (index===0) {
      if (dockClosing || dockHistoryPending) return;
      const onFeed=pageState()[0]==='home';
      dockActive=0;
      document.querySelector('.mobileDock [aria-current]')?.removeAttribute('aria-current');
      trigger.setAttribute('aria-current','page');
      if (dockOpen) closeDock(onFeed ? {} : {destination:trigger.hash});
      else if (!onFeed) location.hash=trigger.hash;
      if (onFeed) {
        if (dockClosing) dockScrollY=0;
        else window.scrollTo(0,0);
      }
    } else {
      openDock(index);
    }
    return;
  }
  if(!dockOpen) return;
  if(event.target.closest('[data-dock-close]')) { closeDock(); return; }
  if(event.target.closest('.dockHandle')) { toggleDockHeight(); return; }
  const chip=event.target.closest('[data-dock-chip]');
  if(chip && dockChip!==Number(chip.dataset.dockChip)){
    const previousChip=dockChip;
    dockChip=Number(chip.dataset.dockChip);
    chip.parentElement.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed','false');
    chip.setAttribute('aria-pressed','true');
    if(dockActive===1||dockActive===2)slideDockChip(document.querySelector('.dockStories'),renderDockStories,dockChip>previousChip?1:-1,dockMotion.matches);
    else renderDockStories();
  }
  const link=event.target.closest('.dockStories a, .dockActions a');
  if(link){
    event.preventDefault();
    closeDock({destination:link.hash});
  }
});


function mountMobileDock(){if(document.getElementById('dock-layer'))return;document.getElementById('publication').insertAdjacentHTML('beforeend',mobileDock('home',''));}
function unmountMobileDock(){if(dockOpen){dockOpen=false;finishDockClose(false)}document.getElementById('dock-layer')?.remove();}
window.ilhamOpenDock=openDock;
window.addEventListener('hashchange',()=>{if(!dockMedia.matches)return;const [page,param]=pageState();const f=document.getElementById('preview');if(page==='home'){f.contentWindow?.ilhamRestoreHome?.();}else{const items=page==='article'?wire.filter(n=>n.id===param):page==='latest'?wire:select(param);f.contentWindow?.ilhamShowResults?.(page==='article'?'সংবাদ প্রিভিউ':page==='latest'?'সর্বশেষ':param,items);}});
