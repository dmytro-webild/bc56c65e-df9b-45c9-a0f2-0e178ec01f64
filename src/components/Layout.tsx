import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="SEONGSU COFFEE"
          navItems={[
            {
              name: "매장 소개",
              href: "#about"
            },
            {
              name: "시그니처 메뉴",
              href: "#product"
            },
            {
              name: "고객 후기",
              href: "#testimonial"
            },
            {
              name: "오시는 길",
              href: "#faq-slash-list"
            },
            {
              name: "단체 예약",
              href: "#contact-reserve-form"
            }
          ]}
          primaryButton={{
            text: "단체 예약 문의",
            href: "#contact-reserve-form"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="SEONGSU COFFEE"
          stickerText="스페셜티 커피"
          newsletterTitle="뉴스레터 구독"
          emailLabel="이메일 주소*"
          emailPlaceholder="hello@seongsucoffee.com"
          submitText="구독하기"
          imageSrc="https://img.b2bpic.net/free-photo/man-preparing-coffee-coffee-shop_23-2148366577.jpg"
          imageAlt="성수동 스페셜티 커피 드립 브루잉"
          caption="/성수동의 정성이 담긴 스페셜티 커피"
          columns={[
            {
              title: "위치",
              items: [
                {
                  label: "서울시 성동구 연무장길 42"
                },
                {
                  label: "오시는 길 안내",
                  href: "#faq-slash-list"
                }
              ]
            },
            {
              title: "영업시간",
              items: [
                {
                  label: "매일 10:00 - 22:00"
                },
                {
                  label: "라스트 오더 21:30"
                }
              ]
            },
            {
              title: "연락처",
              items: [
                {
                  label: "02-463-1741",
                  href: "tel:02-463-1741"
                },
                {
                  label: "hello@seongsucoffee.com",
                  href: "mailto:hello@seongsucoffee.com"
                }
              ]
            },
            {
              title: "소셜 미디어",
              items: [
                {
                  label: "인스타그램",
                  href: "#"
                },
                {
                  label: "네이버 지도",
                  href: "#"
                }
              ]
            },
            {
              title: "바로가기",
              items: [
                {
                  label: "시그니처 메뉴",
                  href: "#product"
                },
                {
                  label: "카페 스토리",
                  href: "#about"
                },
                {
                  label: "손님 후기",
                  href: "#testimonial"
                },
                {
                  label: "단체 예약 문의",
                  href: "#contact-reserve-form"
                }
              ]
            }
          ]}
          copyright="© 2026 SEONGSU COFFEE. All rights reserved."
          credit="SEONGSU COFFEE"
          successText="뉴스레터 구독이 완료되었습니다."
          sendingText="전송 중..."
          errorText="전송에 실패했습니다. 다시 시도해 주세요."
          ariaLabel="푸터"
        />
      </footer>
    </div>
  );
}
