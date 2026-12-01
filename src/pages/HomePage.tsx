import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import AboutScatteredPolaroids from "@/components/sections/about/AboutScatteredPolaroids";
import ProductBestsellerTrack from "@/components/sections/product/ProductBestsellerTrack";
import TestimonialVideoCoverflow from "@/components/sections/testimonial/TestimonialVideoCoverflow";
import FaqSlashList from "@/components/sections/faq/FaqSlashList";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://img.b2bpic.net/free-photo/front-view-female-barista-pouring-coffee-milk-glass_23-2148824378.jpg",
          "https://img.b2bpic.net/free-photo/man-preparing-coffee-coffee-shop_23-2148366577.jpg",
          "https://img.b2bpic.net/free-photo/smiling-asian-barista-girl-making-coffee-pouring-steamed-milk-into-cappuccino-doing-latte-art-cup_1258-130474.jpg",
          "https://img.b2bpic.net/free-photo/crop-hands-holding-cup-coffee_23-2147765433.jpg",
          "https://img.b2bpic.net/free-photo/white-coffee-roasted-beans-black_1303-1937.jpg"
        ]}
        label="/스페셜티 원두 당일 로스팅 중"
        caption="/성수동 SEONGSU COFFEE"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="SEONGSU COFFEE"
          description="매일 아침 엄선된 최고 등급 스페셜티 생두를 직접 당일 직화 로스팅합니다. 일반 프랜차이즈 커피와 차별화된 깊은 아로마와 섬세한 미디엄 로스팅의 풍미를 성수동 로스터리에서 경험해 보세요."
          imageSrc="https://img.b2bpic.net/free-photo/coffee-cup_1339-4976.jpg"
          imageAlt="white coffee cup on table"
          leftLabel="/스페셜티 직화 로스터리"
          rightLabel="/아래로 스크롤"
          marquee={[
            "산지 엄선 스페셜티 생두",
            "당일 자체 직화 로스팅",
            "정교한 맞춤 핸드드립"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="about" data-webild-section="AboutScatteredPolaroids" data-webild-section-id="AboutScatteredPolaroids-1" data-section="about">
        <AboutScatteredPolaroids
          label="성수동 공간 철학"
          title="원두의 산지부터 잔에 담기기까지"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/coffee-morning_181624-36768.jpg",
              imageAlt: "Coffee in the morning",
              caption: "정성으로 내린 필터 커피",
              sticker: "매일 직화 로스팅"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/male-barista-preparing-coffee_23-2148824432.jpg",
              imageAlt: "Male barista preparing coffee",
              caption: "부드러운 스팀 밀크 라떼"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/crop-hand-holding-coffee-tray_23-2147885889.jpg",
              imageAlt: "Crop hand holding coffee over tray",
              caption: "온기가 느껴지는 한 잔"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/cheerful-young-beautiful-redhaired-woman-glasses-using-her-phone-touchpad-notebook-while-sitting-her-working-place-cafe-with-cup-coffee_627829-6743.jpg",
              imageAlt: "Cheerful young beautiful redhaired woman in glasses using her phone touchpad and notebook while sitting at her working place on cafe with cup of coffee",
              caption: "아늑하고 차분한 아날로그 공간",
              sticker: "편안한 휴식 공간"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/black-ground-coffee-barista-brews-drink-coffee-glass-jug_1157-47316.jpg",
              imageAlt: "Black ground coffee. Barista brews a drink. Coffee in a glass jug.",
              caption: "산지 엄선 스페셜티 원두"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/시그니처 메뉴"
          title="바리스타가 권하는 정성스러운 한 잔"
          items={[
            {
              name: "성수 블렌드 드립",
              price: "₩6,500",
              imageSrc: "https://img.b2bpic.net/free-photo/man-making-drip-fresh-coffee-vintage-coffee-shop_1150-14522.jpg",
              imageAlt: "Man making drip fresh coffee in vintage coffee shop"
            },
            {
              name: "콜드브루 시그니처",
              price: "₩6,000",
              imageSrc: "https://img.b2bpic.net/free-photo/cups-drink-blue_114579-29105.jpg",
              imageAlt: "Cups of drink on blue."
            },
            {
              name: "벨벳 라떼",
              price: "₩6,000",
              imageSrc: "https://img.b2bpic.net/free-photo/latte-with-steamed-milk-cup_140725-11053.jpg",
              imageAlt: "latte with steamed milk in a cup"
            },
            {
              name: "핸드메이드 쿠키",
              price: "₩3,800",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-holding-tray-with-chocolate-cookies-close-up_169016-46888.jpg",
              imageAlt: "Woman holding tray with chocolate cookies close up"
            },
            {
              name: "시그니처 크로와상",
              price: "₩4,500",
              imageSrc: "https://img.b2bpic.net/free-photo/traditional-pastry-decorated-with-sesame-seeds-wooden-plate_114579-82244.jpg",
              imageAlt: "Traditional pastry decorated with sesame seeds on wooden plate. "
            },
            {
              name: "아이스 핸드드립",
              price: "₩6,500",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-with-iced-coffee-beverage_23-2149648725.jpg",
              imageAlt: "Still life with iced coffee beverage"
            },
            {
              name: "오늘의 디저트",
              price: "₩7,000",
              imageSrc: "https://img.b2bpic.net/free-photo/little-delicious-cake-with-cracker-fresh-cranberries-inside-brown-plate-wood_140725-30043.jpg",
              imageAlt: "little delicious cake with cracker fresh cranberries inside brown plate on wood"
            }
          ]}
          button={{
            text: "전체 메뉴 보기",
            href: "#product"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="고객 후기"
          title="손님들이 남겨주신 이야기"
          items={[
            {
              name: "김민수",
              caption: "성수동 직장인",
              quote: "핸드드립의 산미가 훌륭해서 점심시간마다 들릅니다.",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-business-man-cafe-drinking-coffee_1303-10327.jpg",
              imageAlt: "African american business man in a cafe drinking coffee"
            },
            {
              name: "이지은",
              caption: "커피 애호가",
              quote: "원두 설명도 친절하게 해주시고 벨벳 라떼가 정말 부드러워요.",
              imageSrc: "https://img.b2bpic.net/free-photo/business-woman-drinking-tea-cafe_1303-10738.jpg",
              imageAlt: "Business woman drinking tea in a cafe"
            },
            {
              name: "박서준",
              caption: "디자이너",
              quote: "차분한 음악과 아늑한 조명 덕분에 작업하기 좋은 공간입니다.",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-boy-with-glasses-sitting-table_23-2148450772.jpg",
              imageAlt: "Medium shot boy with glasses sitting at a table"
            },
            {
              name: "최아영",
              caption: "단골 손님",
              quote: "갓 구운 크로와상과 콜드브루 조합을 가장 좋아해요.",
              imageSrc: "https://img.b2bpic.net/free-photo/person-ordering-food-restaurant_23-2149269224.jpg",
              imageAlt: "Person ordering food at restaurant"
            },
            {
              name: "정우진",
              caption: "대학생",
              quote: "성수동에서 맛과 분위기를 모두 잡은 몇 안 되는 카페입니다.",
              imageSrc: "https://img.b2bpic.net/free-photo/teenager-with-book-smiling_23-2147860726.jpg",
              imageAlt: "Teenager with book smiling "
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="/ 카페 안내"
          title="성수동 매장 방문 및 이용 안내"
          description="성수동 연무장길 매장의 위치, 운영시간, 주차 및 단체 예약에 관한 안내입니다."
          sticker="정성 가득 커피"
          items={[
            {
              title: "찾아오시는 길 및 대중교통",
              description: "서울시 성동구 연무장길 42에 위치해 있으며, 지하철 2호선 성수역 3번 출구에서 도보 5분 거리입니다."
            },
            {
              title: "운영 시간 및 라스트 오더",
              description: "매일 10:00부터 22:00까지 운영하며, 주문 마감(라스트 오더)은 21:30입니다."
            },
            {
              title: "단체 예약 및 매장 문의",
              description: "단체석 예약 및 방문 문의는 전화 02-463-1741 또는 이메일 hello@seongsucoffee.com으로 연락해 주세요."
            },
            {
              title: "주차 가능 여부 안내",
              description: "매장 전용 주차 공간이 따로 마련되어 있지 않아 인근 성수동 공영주차장 이용을 권장해 드립니다."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="단체 예약"
          title="단체 예약 문의"
          description="소규모 모임이나 촬영, 단체 대관이 필요하시면 미리 문의해 주세요. 일정과 인원에 맞춰 준비해 드립니다."
          submitText="예약 문의하기"
          successText="접수 완료! 빠르게 답변드릴게요."
          sendingText="전송 중..."
          errorText="전송 실패. 다시 시도해 주세요."
          details={[
            "서울시 성동구 연무장길 42",
            "매일 10:00 - 22:00",
            "02-463-1741"
          ]}
          imageAlt="성수동 스페셜티 커피 카페 내관과 바리스타"
          stickerText="정성스러운 한 잔"
          labels={{
            name: "성함",
            email: "이메일",
            date: "방문 날짜",
            guests: "인원 수",
            note: "요청 사항"
          }}
        />
      </div>
    </>
  );
}
