import React, { useState, useMemo } from 'react'
import ReactDOM from 'react-dom/client'
import './styles.css'

// Lucide icons as inline SVG components
const Search = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <path d="m21 21-4.35-4.35"></path>
    </svg>
);

const Heart = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
);

const Info = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 16v-4"></path>
        <path d="M12 8h.01"></path>
    </svg>
);

const BookOpen = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
    </svg>
);

const Phone = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
);

const AlertCircle = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 8v4"></path>
        <path d="M12 16h.01"></path>
    </svg>
);

const Volume2 = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    </svg>
);

const KoreanPhraseGuide = () => {
    const [activeCategory, setActiveCategory] = useState('basics');
    const [searchQuery, setSearchQuery] = useState('');
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('koreanFavorites');
        return saved ? JSON.parse(saved) : [];
    });
    const [showPronunciation, setShowPronunciation] = useState(false);

    const pronunciationGuide = {
        title: "Pronunciation Guide",
        rules: [
            { letter: "eo", sound: "Like 'uh' in 'hut'" },
            { letter: "ae", sound: "Like 'a' in 'cat'" },
            { letter: "eu", sound: "Like 'oo' in 'book' but unrounded" },
            { letter: "ui", sound: "Like 'we' said quickly" },
            { letter: "ng", sound: "Like 'ng' in 'sing' (at end of syllables)" },
            { letter: "r/l", sound: "Between English 'r' and 'l'" }
        ],
        tips: [
            "Korean has relatively even stress across syllables",
            "Double consonants (like 'kk', 'tt') are pronounced with tension",
            "Final consonants are softer than in English"
        ]
    };

    const phrases = {
        basics: {
            title: "🌟 Fundamental Basics",
            color: "bg-blue-50 border-blue-300",
            phrases: [
                { english: "Hello (formal)", korean: "안녕하세요", romanization: "annyeonghaseyo", pronunciation: "ahn-NYUNG-hah-say-yo", context: "Use in all formal situations - shops, restaurants, strangers" },
                { english: "Hello (casual)", korean: "안녕", romanization: "annyeong", pronunciation: "ahn-NYUNG", context: "Only use with close friends your age or younger" },
                { english: "Thank you", korean: "감사합니다", romanization: "gamsahamnida", pronunciation: "gum-SAH-hahm-nee-dah", context: "Formal and polite. Very common for tourists to use" },
                { english: "Thank you (casual)", korean: "고마워요", romanization: "gomawoyo", pronunciation: "go-MAH-wuh-yo", context: "Semi-formal, friendly tone" },
                { english: "Excuse me / I'm sorry", korean: "죄송합니다", romanization: "joesonghamnida", pronunciation: "jway-SONG-hahm-nee-dah", context: "Use to apologize or get someone's attention politely" },
                { english: "Yes", korean: "네", romanization: "ne", pronunciation: "neh", context: "Universal agreement" },
                { english: "No", korean: "아니요", romanization: "aniyo", pronunciation: "AH-nee-yo", context: "Polite refusal or negation" },
                { english: "Please", korean: "주세요", romanization: "juseyo", pronunciation: "joo-SAY-yo", context: "Add to end of requests: 'water juseyo' = water please" },
                { english: "I don't understand", korean: "이해 못 해요", romanization: "ihae mot haeyo", pronunciation: "ee-HAY moht HAY-yo", context: "Very useful phrase!" },
                { english: "Do you speak English?", korean: "영어 할 수 있어요?", romanization: "yeongeo hal su isseoyo?", pronunciation: "YUNG-uh hahl soo ee-SUH-yo?", context: "Many young people in Seoul speak some English" },
                { english: "Please speak slowly", korean: "천천히 말씀해 주세요", romanization: "cheoncheonhi malseumhae juseyo", pronunciation: "chun-chun-HEE mahl-SOOM-hay joo-say-yo", context: "Very helpful when learning" },
                { english: "One more time please", korean: "한 번 더 주세요", romanization: "han beon deo juseyo", pronunciation: "hahn bun duh joo-SAY-yo", context: "For repeating something" },
                { english: "Can you write it down?", korean: "써 주실 수 있어요?", romanization: "sseo jusil su isseoyo?", pronunciation: "ssuh joo-SHEEL soo ee-SUH-yo?", context: "Helpful for addresses or important info" },
                { english: "I'm a tourist", korean: "저는 관광객이에요", romanization: "jeoneun gwangwanggaegieyo", pronunciation: "juh-NOON gwahng-wahng-GAYG-ee-eh-yo", context: "Explains your situation politely" },
                { english: "Help!", korean: "도와주세요!", romanization: "dowajuseyo!", pronunciation: "doh-WAH-joo-say-yo!", context: "Emergency assistance" }
            ]
        },
        transportation: {
            title: "🚇 Transportation & Navigation",
            color: "bg-green-50 border-green-300",
            phrases: [
                { english: "Where is...?", korean: "...어디예요?", romanization: "...eodiyeyo?", pronunciation: "...UH-dee-yeh-yo?", context: "Fill in location before 'eodiyeyo'" },
                { english: "Where is the subway station?", korean: "지하철역이 어디예요?", romanization: "jihacheol-yeogi eodiyeyo?", pronunciation: "jee-hah-CHUL-yuh-gee UH-dee-yeh-yo?", context: "Subway is the best way to get around Seoul" },
                { english: "Where is the bathroom?", korean: "화장실이 어디예요?", romanization: "hwajangsiri eodiyeyo?", pronunciation: "hwah-JAHNG-sheer-ee UH-dee-yeh-yo?", context: "Most useful phrase ever!" },
                { english: "How do I get to...?", korean: "...어떻게 가요?", romanization: "...eotteoke gayo?", pronunciation: "...UH-ttuh-keh GAH-yo?", context: "For directions" },
                { english: "Please go to this address", korean: "이 주소로 가 주세요", romanization: "i jusoro ga juseyo", pronunciation: "ee joo-SOH-roh gah joo-SAY-yo", context: "For taxis - show written address" },
                { english: "Please stop here", korean: "여기서 세워 주세요", romanization: "yeogiseo sewo juseyo", pronunciation: "YUH-gee-suh SEH-wuh joo-SAY-yo", context: "Taxi or bus" },
                { english: "How much is it? (taxi fare)", korean: "얼마예요?", romanization: "eolmayeyo?", pronunciation: "UHL-mah-yeh-yo?", context: "Taxis have meters, so price is fixed" },
                { english: "Airport please", korean: "공항으로 가 주세요", romanization: "gonghang-euro ga juseyo", pronunciation: "gong-HAHNG-uh-roh gah joo-SAY-yo", context: "For taxi" },
                { english: "Which line?", korean: "몇 호선이에요?", romanization: "myeot hoseonieyo?", pronunciation: "myuht HOH-sun-ee-eh-yo?", context: "Subway lines are numbered" },
                { english: "Is this the right direction?", korean: "이 방향이 맞아요?", romanization: "i banghyangi majayo?", pronunciation: "ee bahng-HYAHNG-ee mah-JAH-yo?", context: "Confirming subway direction" },
                { english: "Where do I transfer?", korean: "어디서 갈아타요?", romanization: "eodiseo garatayo?", pronunciation: "UH-dee-suh gah-RAH-tah-yo?", context: "Subway transfers" },
                { english: "Can I walk there?", korean: "걸어갈 수 있어요?", romanization: "georeogal su isseoyo?", pronunciation: "guh-RUH-gahl soo ee-SUH-yo?", context: "Checking distance" }
            ]
        },
        accommodation: {
            title: "🏨 Accommodation",
            color: "bg-purple-50 border-purple-300",
            phrases: [
                { english: "I have a reservation", korean: "예약했어요", romanization: "yeyakaesseoyo", pronunciation: "yeh-YAHK-hay-ssuh-yo", context: "Check-in phrase" },
                { english: "Check-in please", korean: "체크인 할게요", romanization: "chekeuin halgeyo", pronunciation: "CHEH-kuh-in hahl-GAY-yo", context: "At hotel front desk" },
                { english: "Check-out please", korean: "체크아웃 할게요", romanization: "chekeaut halgeyo", pronunciation: "CHEH-kuh-out hahl-GAY-yo", context: "When leaving" },
                { english: "What time is check-out?", korean: "체크아웃 몇 시예요?", romanization: "chekeaut myeot siyeyo?", pronunciation: "CHEH-kuh-out myuht SHEE-yeh-yo?", context: "Asking about timing" },
                { english: "Can I have more towels?", korean: "수건 더 주실 수 있어요?", romanization: "sugeon deo jusil su isseoyo?", pronunciation: "soo-GUHN duh joo-SHEEL soo ee-SUH-yo?", context: "Room service request" },
                { english: "The air conditioning doesn't work", korean: "에어컨이 안 돼요", romanization: "eeokoni an dwaeyo", pronunciation: "EH-uh-kun-ee ahn DWAY-yo", context: "Reporting problems" },
                { english: "The hot water doesn't work", korean: "온수가 안 나와요", romanization: "onsuga an nawayo", pronunciation: "ohn-SOO-gah ahn nah-WAH-yo", context: "Common issue" },
                { english: "What's the Wi-Fi password?", korean: "와이파이 비밀번호가 뭐예요?", romanization: "waipai bimilbeonhoga mwoyeyo?", pronunciation: "WAH-ee-pah-ee bee-MEEL-bun-hoh-gah MWUH-yeh-yo?", context: "Essential info!" },
                { english: "Can you keep my luggage?", korean: "짐 맡아 주실 수 있어요?", romanization: "jim mada jusil su isseoyo?", pronunciation: "jeem mah-DAH joo-SHEEL soo ee-SUH-yo?", context: "Baggage storage" },
                { english: "Can I change rooms?", korean: "방 바꿀 수 있어요?", romanization: "bang bakkul su isseoyo?", pronunciation: "bahng bahk-KOOL soo ee-SUH-yo?", context: "If there's a problem" }
            ]
        },
        dining: {
            title: "🍜 Dining & Food",
            color: "bg-red-50 border-red-300",
            phrases: [
                { english: "Table for two please", korean: "두 명이요", romanization: "du myeongieyo", pronunciation: "doo myung-EE-yo", context: "Change number as needed: 한 (han) = 1, 세 (se) = 3" },
                { english: "Menu please", korean: "메뉴판 주세요", romanization: "menyupan juseyo", pronunciation: "meh-NYOO-pahn joo-SAY-yo", context: "Most restaurants have picture menus" },
                { english: "I'll have this", korean: "이거 주세요", romanization: "igeo juseyo", pronunciation: "EE-guh joo-SAY-yo", context: "Point at menu item" },
                { english: "Is this spicy?", korean: "이거 매워요?", romanization: "igeo maewoyo?", pronunciation: "EE-guh MAY-wuh-yo?", context: "IMPORTANT for non-spicy eaters!" },
                { english: "Not spicy please", korean: "안 맵게 해 주세요", romanization: "an maepge hae juseyo", pronunciation: "ahn MAYP-geh hay joo-SAY-yo", context: "Request mild version" },
                { english: "No pork please", korean: "돼지고기 빼 주세요", romanization: "dwaejigogi ppae juseyo", pronunciation: "DWAY-jee-goh-gee PPAY joo-SAY-yo", context: "Dietary restriction" },
                { english: "No beef please", korean: "소고기 빼 주세요", romanization: "sogogi ppae juseyo", pronunciation: "soh-GOH-gee PPAY joo-SAY-yo", context: "Dietary restriction" },
                { english: "No seafood please", korean: "해산물 빼 주세요", romanization: "haesanmul ppae juseyo", pronunciation: "HAY-sahn-mool PPAY joo-SAY-yo", context: "Dietary restriction" },
                { english: "Vegetarian options?", korean: "채식 메뉴 있어요?", romanization: "chaesik menyu isseoyo?", pronunciation: "CHAY-sheek meh-NYOO ee-SUH-yo?", context: "Vegetarian food is less common but growing" },
                { english: "Water please", korean: "물 주세요", romanization: "mul juseyo", pronunciation: "mool joo-SAY-yo", context: "Often self-service at tables" },
                { english: "One more please", korean: "하나 더 주세요", romanization: "hana deo juseyo", pronunciation: "HAH-nah duh joo-SAY-yo", context: "Ordering more" },
                { english: "Check please / Bill please", korean: "계산해 주세요", romanization: "gyesanhae juseyo", pronunciation: "gyeh-SAHN-hay joo-SAY-yo", context: "Often pay at counter, not at table" },
                { english: "It was delicious", korean: "맛있었어요", romanization: "masisseoisseoyo", pronunciation: "mah-shee-SSUH-ssuh-yo", context: "Great compliment to staff!" },
                { english: "Excuse me! (calling server)", korean: "저기요!", romanization: "jeogiyo!", pronunciation: "juh-GEE-yo!", context: "Perfectly polite to call servers this way in Korea" },
                { english: "To go please / Takeaway", korean: "포장해 주세요", romanization: "pojanghae juseyo", pronunciation: "poh-JAHNG-hay joo-SAY-yo", context: "For takeout" },
                { english: "Can I try this?", korean: "이거 맛볼 수 있어요?", romanization: "igeo matbol su isseoyo?", pronunciation: "EE-guh maht-BOHL soo ee-SUH-yo?", context: "At markets or food stalls" }
            ]
        },
        shopping: {
            title: "🛍️ Shopping & Money",
            color: "bg-yellow-50 border-yellow-300",
            phrases: [
                { english: "How much is this?", korean: "이거 얼마예요?", romanization: "igeo eolmayeyo?", pronunciation: "EE-guh UHL-mah-yeh-yo?", context: "Essential shopping phrase" },
                { english: "Too expensive", korean: "너무 비싸요", romanization: "neomu bissayo", pronunciation: "nuh-MOO bee-SSAH-yo", context: "Prices usually fixed in stores, but OK at markets" },
                { english: "Can you give me a discount?", korean: "깎아 주실 수 있어요?", romanization: "kkakka jusil su isseoyo?", pronunciation: "KKAHK-ah joo-SHEEL soo ee-SUH-yo?", context: "Only appropriate at traditional markets, NOT retail stores" },
                { english: "Do you have a bigger/smaller size?", korean: "더 큰/작은 사이즈 있어요?", romanization: "deo keun/jageun saijeu isseoyo?", pronunciation: "duh KUHN/JAH-geun SAH-ee-juh ee-SUH-yo?", context: "For clothes" },
                { english: "Can I try this on?", korean: "입어봐도 돼요?", romanization: "ibeobwado dwaeyo?", pronunciation: "ee-BUH-bwah-doh DWAY-yo?", context: "Trying on clothes" },
                { english: "Where's the fitting room?", korean: "탈의실 어디예요?", romanization: "taruisil eodiyeyo?", pronunciation: "tahl-WEE-sheel UH-dee-yeh-yo?", context: "In clothing stores" },
                { english: "Do you have this in another color?", korean: "다른 색깔 있어요?", romanization: "dareun saekkal isseoyo?", pronunciation: "dah-REUN SAYK-kahl ee-SUH-yo?", context: "Looking for options" },
                { english: "I'm just looking", korean: "그냥 구경하는 거예요", romanization: "geunyang gugyeonghaneun geoyeyo", pronunciation: "geuhn-YAHNG goo-GYUNG-hah-neun guh-YEH-yo", context: "When salespeople approach" },
                { english: "Can I pay by card?", korean: "카드로 계산할 수 있어요?", romanization: "kadeuro gyesanhal su isseoyo?", pronunciation: "KAH-deu-roh gyeh-SAHN-hahl soo ee-SUH-yo?", context: "Cards widely accepted in Korea" },
                { english: "Cash only?", korean: "현금만 돼요?", romanization: "hyeongeumman dwaeyo?", pronunciation: "hyun-GEUM-mahn DWAY-yo?", context: "Some small vendors cash only" },
                { english: "Receipt please", korean: "영수증 주세요", romanization: "yeongsujeung juseyo", pronunciation: "yung-SOO-jeung joo-SAY-yo", context: "For records" },
                { english: "Can I return this?", korean: "환불할 수 있어요?", romanization: "hwanbulhal su isseoyo?", pronunciation: "hwahn-BOOL-hahl soo ee-SUH-yo?", context: "Return policy varies by store" },
                { english: "Can I exchange this?", korean: "교환할 수 있어요?", romanization: "gyohwanhal su isseoyo?", pronunciation: "gyoh-HWAHN-hahl soo ee-SUH-yo?", context: "For exchanges" },
                { english: "Do you have...?", korean: "...있어요?", romanization: "...isseoyo?", pronunciation: "...ee-SUH-yo?", context: "Asking if something is available" }
            ]
        },
        social: {
            title: "👥 Social Interactions",
            color: "bg-pink-50 border-pink-300",
            phrases: [
                { english: "Nice to meet you", korean: "만나서 반가워요", romanization: "mannaseo bangawoyo", pronunciation: "mahn-NAH-suh bahn-GAH-wuh-yo", context: "First meeting" },
                { english: "What's your name?", korean: "이름이 뭐예요?", romanization: "ireumi mwoyeyo?", pronunciation: "ee-REU-mee MWUH-yeh-yo?", context: "Getting to know someone" },
                { english: "My name is...", korean: "제 이름은...이에요", romanization: "je ireumeun...ieyo", pronunciation: "jeh ee-REU-meun...ee-EH-yo", context: "Introducing yourself" },
                { english: "Where are you from?", korean: "어디서 왔어요?", romanization: "eodiseo wasseoyo?", pronunciation: "UH-dee-suh WAH-ssuh-yo?", context: "Common small talk" },
                { english: "I'm from [country]", korean: "저는 [나라]에서 왔어요", romanization: "jeoneun [nara]eseo wasseoyo", pronunciation: "juh-NOON [NAH-rah]-eh-suh WAH-ssuh-yo", context: "America = 미국 (miguk), UK = 영국 (yeongguk)" },
                { english: "This is my first time in Korea", korean: "한국 처음이에요", romanization: "hanguk cheoeumieyo", pronunciation: "hahn-GOOK chuh-UHM-ee-eh-yo", context: "Sharing experience" },
                { english: "Korea is beautiful", korean: "한국 아름다워요", romanization: "hanguk areumdawoyo", pronunciation: "hahn-GOOK ah-REUM-dah-wuh-yo", context: "Compliment" },
                { english: "The food is delicious", korean: "음식이 정말 맛있어요", romanization: "eumsigi jeongmal masisseoyo", pronunciation: "EUM-sheek-ee jung-MAHL mah-shee-SSUH-yo", context: "Food compliment" },
                { english: "Can I take a picture?", korean: "사진 찍어도 돼요?", romanization: "sajin jjigeodo dwaeyo?", pronunciation: "SAH-jeen JJEE-guh-doh DWAY-yo?", context: "Asking permission" },
                { english: "Can you take a picture of me/us?", korean: "사진 좀 찍어 주실래요?", romanization: "sajin jom jjigeo jusilraeyo?", pronunciation: "SAH-jeen johm JJEE-guh joo-SHEEL-ray-yo?", context: "Asking someone to photograph you" },
                { english: "Thank you for your help", korean: "도와주셔서 감사해요", romanization: "dowajusyeoseo gamsahaeyo", pronunciation: "doh-WAH-joo-shyuh-suh gahm-SAH-hay-yo", context: "Expressing gratitude" },
                { english: "Can you recommend...?", korean: "...추천해 주실 수 있어요?", romanization: "...chucheonhae jusil su isseoyo?", pronunciation: "...choo-CHUN-hay joo-SHEEL soo ee-SUH-yo?", context: "Asking for recommendations" },
                { english: "What do you recommend?", korean: "뭐 추천해요?", romanization: "mwo chucheonhaeyo?", pronunciation: "MWUH choo-CHUN-hay-yo?", context: "General recommendation" },
                { english: "You speak Korean well!", korean: "한국어 잘하시네요!", romanization: "hangugeo jalhasyeneyo!", pronunciation: "hahn-GOO-guh jahl-HAH-shee-neh-yo!", context: "Compliment you'll likely hear!" }
            ]
        },
        numbers: {
            title: "🔢 Numbers & Time",
            color: "bg-indigo-50 border-indigo-300",
            phrases: [
                { english: "Numbers 1-10 (Native Korean)", korean: "하나, 둘, 셋, 넷, 다섯, 여섯, 일곱, 여덟, 아홉, 열", romanization: "hana, dul, set, net, daseot, yeoseot, ilgop, yeodeol, ahop, yeol", pronunciation: "HAH-nah, dool, set, net, dah-SUHT, yuh-SUHT, eel-GOP, yuh-DUHL, ah-HOP, yuhl", context: "Use for counting items, people, and age under 50" },
                { english: "Numbers 1-10 (Sino-Korean)", korean: "일, 이, 삼, 사, 오, 육, 칠, 팔, 구, 십", romanization: "il, i, sam, sa, o, yuk, chil, pal, gu, sip", pronunciation: "eel, ee, sahm, sah, oh, yook, cheel, pahl, goo, sheep", context: "Use for money, phone numbers, addresses, dates" },
                { english: "20, 30, 40, 50", korean: "이십, 삼십, 사십, 오십", romanization: "isip, samsip, sasip, osip", pronunciation: "ee-SHEEP, sahm-SHEEP, sah-SHEEP, oh-SHEEP", context: "Sino-Korean for tens" },
                { english: "100, 1,000, 10,000", korean: "백, 천, 만", romanization: "baek, cheon, man", pronunciation: "beck, chun, mahn", context: "Korean counts in 10,000s (만) not 1,000s!" },
                { english: "What time is it?", korean: "몇 시예요?", romanization: "myeot siyeyo?", pronunciation: "myuht SHEE-yeh-yo?", context: "Asking the time" },
                { english: "1 o'clock, 2 o'clock", korean: "한 시, 두 시", romanization: "han si, du si", pronunciation: "hahn shee, doo shee", context: "Hours use native Korean numbers" },
                { english: "30 minutes", korean: "삼십 분", romanization: "samsip bun", pronunciation: "sahm-SHEEP boon", context: "Minutes use Sino-Korean numbers" },
                { english: "What day is it?", korean: "무슨 요일이에요?", romanization: "museun yoirieyo?", pronunciation: "moo-SEUN yoh-EE-ree-eh-yo?", context: "Asking the day of week" },
                { english: "Monday, Tuesday, Wednesday", korean: "월요일, 화요일, 수요일", romanization: "woryoil, hwayoil, suyoil", pronunciation: "wuhl-YOH-eel, hwah-YOH-eel, soo-YOH-eel", context: "Days of the week" },
                { english: "Thursday, Friday", korean: "목요일, 금요일", romanization: "mogyoil, geumyoil", pronunciation: "mohk-YOH-eel, geum-YOH-eel", context: "Days of the week" },
                { english: "Saturday, Sunday", korean: "토요일, 일요일", romanization: "toyoil, ilyoil", pronunciation: "toh-YOH-eel, eel-YOH-eel", context: "Weekend days" },
                { english: "Today, Tomorrow, Yesterday", korean: "오늘, 내일, 어제", romanization: "oneul, naeil, eoje", pronunciation: "OH-neul, NAY-eel, UH-jeh", context: "Time references" },
                { english: "5,000 won", korean: "오천 원", romanization: "ocheon won", pronunciation: "oh-CHUN wuhn", context: "Currency - won uses Sino-Korean" }
            ]
        },
        emergency: {
            title: "🚨 Emergency & Health",
            color: "bg-red-100 border-red-400",
            phrases: [
                { english: "Help!", korean: "도와주세요!", romanization: "dowajuseyo!", pronunciation: "doh-WAH-joo-say-yo!", context: "Emergency" },
                { english: "Call the police!", korean: "경찰 불러 주세요!", romanization: "gyeongchal bulleo juseyo!", pronunciation: "gyung-CHAHL bool-RUH joo-SAY-yo!", context: "Emergency - Police: 112" },
                { english: "Call an ambulance!", korean: "119 불러 주세요!", romanization: "119 bulleo juseyo!", pronunciation: "il-il-gu bool-RUH joo-SAY-yo!", context: "Emergency - Fire/Ambulance: 119" },
                { english: "I need a doctor", korean: "의사 선생님이 필요해요", romanization: "uisa seonsaengnimi piryohaeyo", pronunciation: "WEE-sah sun-SANG-nee-mee peel-YOH-hay-yo", context: "Medical need" },
                { english: "Where is the hospital?", korean: "병원이 어디예요?", romanization: "byeongwoni eodiyeyo?", pronunciation: "byung-WON-ee UH-dee-yeh-yo?", context: "Finding medical care" },
                { english: "I'm sick", korean: "아파요", romanization: "apayo", pronunciation: "ah-PAH-yo", context: "Feeling unwell" },
                { english: "My stomach hurts", korean: "배가 아파요", romanization: "baega apayo", pronunciation: "BAY-gah ah-PAH-yo", context: "Stomach ache" },
                { english: "My head hurts", korean: "머리가 아파요", romanization: "meoriga apayo", pronunciation: "muh-REE-gah ah-PAH-yo", context: "Headache" },
                { english: "I have a fever", korean: "열이 나요", romanization: "yeori nayo", pronunciation: "YUH-ree NAH-yo", context: "Fever" },
                { english: "Where is the pharmacy?", korean: "약국이 어디예요?", romanization: "yakgugi eodiyeyo?", pronunciation: "yahk-GOOK-ee UH-dee-yeh-yo?", context: "Finding medicine" },
                { english: "I need medicine", korean: "약이 필요해요", romanization: "yagi piryohaeyo", pronunciation: "YAH-gee peel-YOH-hay-yo", context: "Pharmacy request" },
                { english: "Do you have painkillers?", korean: "진통제 있어요?", romanization: "jintongje isseoyo?", pronunciation: "jeen-TOHNG-jeh ee-SUH-yo?", context: "Common medicine" },
                { english: "I lost my passport", korean: "여권을 잃어버렸어요", romanization: "yeogwoneul ireobeoryeosseoyo", pronunciation: "yuh-GWON-eul ee-RUH-buh-ryuh-SSUH-yo", context: "Serious problem - contact embassy" },
                { english: "I lost my wallet", korean: "지갑을 잃어버렸어요", romanization: "jigabeul ireobeoryeosseoyo", pronunciation: "jee-GAH-beul ee-RUH-buh-ryuh-SSUH-yo", context: "Lost item" },
                { english: "Where is the embassy?", korean: "대사관이 어디예요?", romanization: "daesagwani eodiyeyo?", pronunciation: "day-SAH-gwahn-ee UH-dee-yeh-yo?", context: "Finding your country's embassy" },
                { english: "I need help", korean: "도움이 필요해요", romanization: "doumi piryohaeyo", pronunciation: "doh-OO-mee peel-YOH-hay-yo", context: "General assistance" }
            ]
        }
    };

    const culturalNotes = [
        { title: "Formal vs Informal Speech", content: "Korean has distinct speech levels. As a tourist, ALWAYS use formal speech (해요 haeyo ending). Never use casual speech unless invited by someone your age." },
        { title: "Age Hierarchy", content: "Age is very important in Korean culture. Older people receive more formal language and respect. It's common to be asked your age early in conversations." },
        { title: "Bowing", content: "Slight bow when greeting, thanking, or apologizing. Deeper bows show more respect. Not necessary with friends but important in service situations." },
        { title: "No Tipping", content: "Tipping is NOT expected in Korea and can actually be confusing or awkward. Service charges are included. Just say thank you!" },
        { title: "Restaurant Etiquette", content: "It's normal to call servers loudly with '저기요!' (jeogiyo). Water is usually self-service. Many restaurants have a button to call servers." },
        { title: "Shoes Off", content: "Remove shoes when entering homes, some restaurants, and guesthouses. Look for a shoe rack at the entrance as a sign." }
    ];

    const emergencyContacts = [
        { service: "Police", number: "112" },
        { service: "Fire/Ambulance", number: "119" },
        { service: "Tourist Helpline (English)", number: "1330" },
        { service: "Medical Emergency (English)", number: "1339" }
    ];

    const toggleFavorite = (categoryKey, index) => {
        const phraseId = `${categoryKey}-${index}`;
        const newFavorites = favorites.includes(phraseId)
            ? favorites.filter(id => id !== phraseId)
            : [...favorites, phraseId];
        setFavorites(newFavorites);
        localStorage.setItem('koreanFavorites', JSON.stringify(newFavorites));
    };

    const isFavorite = (categoryKey, index) => {
        return favorites.includes(`${categoryKey}-${index}`);
    };

    const filteredPhrases = useMemo(() => {
        if (!searchQuery) return phrases;

        const query = searchQuery.toLowerCase();
        const filtered = {};

        Object.keys(phrases).forEach(category => {
            const matchingPhrases = phrases[category].phrases.filter(phrase =>
                phrase.english.toLowerCase().includes(query) ||
                phrase.korean.includes(query) ||
                phrase.romanization.toLowerCase().includes(query)
            );

            if (matchingPhrases.length > 0) {
                filtered[category] = {
                    ...phrases[category],
                    phrases: matchingPhrases
                };
            }
        });

        return filtered;
    }, [searchQuery]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 shadow-lg">
                <h1 className="text-3xl font-bold mb-2">🇰🇷 Korean Travel Phrase Guide</h1>
                <p className="text-blue-100">Your essential companion for exploring South Korea</p>
            </div>

            <div className="sticky top-0 bg-white shadow-md p-4 z-10">
                <div className="max-w-4xl mx-auto relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search phrases (e.g., 'thank you', 'bathroom', 'spicy')..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                    />
                </div>
            </div>

            <div className="max-w-4xl mx-auto p-4">
                <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                    <button
                        onClick={() => setShowPronunciation(!showPronunciation)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 whitespace-nowrap"
                    >
                        <BookOpen size={18} />
                        {showPronunciation ? 'Hide' : 'Show'} Pronunciation Guide
                    </button>
                    <button
                        onClick={() => setActiveCategory('emergency')}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 whitespace-nowrap"
                    >
                        <Phone size={18} />
                        Emergency
                    </button>
                </div>

                {showPronunciation && (
                    <div className="bg-white rounded-lg shadow-md p-6 mb-6 border-2 border-blue-300">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <BookOpen className="text-blue-600" />
                            {pronunciationGuide.title}
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                            {pronunciationGuide.rules.map((rule, idx) => (
                                <div key={idx} className="bg-blue-50 p-3 rounded">
                                    <span className="font-bold text-blue-700">{rule.letter}</span> → {rule.sound}
                                </div>
                            ))}
                        </div>
                        <div className="border-t pt-4">
                            <h4 className="font-semibold mb-2">💡 Tips:</h4>
                            <ul className="space-y-1">
                                {pronunciationGuide.tips.map((tip, idx) => (
                                    <li key={idx} className="text-sm text-gray-700">• {tip}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}

                {activeCategory === 'emergency' && (
                    <div className="bg-red-50 border-2 border-red-400 rounded-lg p-6 mb-6">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-red-700">
                            <Phone />
                            Emergency Contact Numbers
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {emergencyContacts.map((contact, idx) => (
                                <div key={idx} className="bg-white p-4 rounded-lg shadow">
                                    <div className="font-semibold">{contact.service}</div>
                                    <div className="text-2xl font-bold text-red-600">{contact.number}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
                    {Object.keys(phrases).map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`p-3 rounded-lg font-semibold transition-all ${
                                activeCategory === category
                                    ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                                    : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            {phrases[category].title}
                        </button>
                    ))}
                </div>

                {Object.keys(filteredPhrases).map((category) => (
                    <div
                        key={category}
                        className={`mb-6 ${activeCategory !== category && !searchQuery ? 'hidden' : ''}`}
                    >
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">
                            {filteredPhrases[category].title}
                        </h2>
                        <div className="space-y-3">
                            {filteredPhrases[category].phrases.map((phrase, idx) => (
                                <div
                                    key={idx}
                                    className={`${filteredPhrases[category].color} border-2 rounded-lg p-4 hover:shadow-md transition-shadow`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex-1">
                                            <div className="text-lg font-semibold text-gray-800 mb-1">
                                                {phrase.english}
                                            </div>
                                            <div className="text-2xl font-bold text-gray-900 mb-1">
                                                {phrase.korean}
                                            </div>
                                            <div className="text-sm text-gray-600 italic mb-2">
                                                ({phrase.romanization})
                                            </div>
                                            <div className="flex items-center gap-2 bg-white bg-opacity-60 rounded px-3 py-2 border border-gray-300">
                                                <Volume2 size={16} className="text-blue-600 flex-shrink-0" />
                                                <span className="text-sm font-medium text-gray-800">
                                                    Say it: "{phrase.pronunciation}"
                                                </span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => toggleFavorite(category, idx)}
                                            className="ml-2"
                                        >
                                            <Heart
                                                size={24}
                                                className={isFavorite(category, idx) ? 'fill-red-500 text-red-500' : 'text-gray-400'}
                                            />
                                        </button>
                                    </div>
                                    {phrase.context && (
                                        <div className="mt-2 pt-2 border-t border-gray-300 flex items-start gap-2">
                                            <Info size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
                                            <span className="text-sm text-gray-700">{phrase.context}</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                        <AlertCircle className="text-purple-600" />
                        Essential Cultural Notes
                    </h3>
                    <div className="space-y-4">
                        {culturalNotes.map((note, idx) => (
                            <div key={idx} className="border-l-4 border-purple-500 pl-4 py-2">
                                <h4 className="font-bold text-gray-800 mb-1">{note.title}</h4>
                                <p className="text-gray-700 text-sm">{note.content}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-6 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-6">
                    <h3 className="text-xl font-bold mb-3">🌟 Pro Tips for Travelers</h3>
                    <ul className="space-y-2 text-sm">
                        <li>✅ Download Papago or Naver Translate apps for offline translation</li>
                        <li>✅ Get a T-money card for seamless public transportation</li>
                        <li>✅ Most young Koreans in Seoul speak some English - don't be shy!</li>
                        <li>✅ Korean addresses work differently - have yours written in Korean</li>
                        <li>✅ Many restaurants have English menus or pictures - just ask!</li>
                        <li>✅ Convenience stores (GS25, CU, 7-Eleven) are everywhere and very useful</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

ReactDOM.createRoot(document.getElementById('root')).render(<KoreanPhraseGuide />)
