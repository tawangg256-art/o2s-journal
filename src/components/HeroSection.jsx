import authorImg from '../assets/author.webp'

function HeroSection() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-8 md:px-8 md:py-16 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
      {/* ข้อความหลัก */}
      <div className="text-center lg:text-left">
        <h1 className="text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
          Learn, Build,
          <br />
          Share Code
        </h1>
        <p className="mt-4 text-base text-neutral-600 md:text-lg">
          บันทึกการเรียนรู้สาย Full Stack Developer ในทุกๆ วัน
          จากโค้ดบรรทัดแรกจนถึงโปรเจกต์จริง
        </p>
      </div>

      {/* รูปภาพ: มือถือเต็มความกว้าง, จอใหญ่ขนาดคงที่ */}
      <div className="mx-auto aspect-3/4 w-full overflow-hidden rounded-2xl bg-neutral-100 shadow-md md:w-80 lg:w-72">
        <img
          src={authorImg}
          alt="O2Skrtt"
          width="750"
          height="1000"
          className="h-full w-full object-cover object-top"
        />
      </div>

      {/* ข้อมูลผู้เขียน */}
      <div>
        <p className="text-sm text-neutral-600">-Author</p>
        <h2 className="mt-1 text-2xl font-semibold md:text-3xl">O2Skrtt</h2>
        <p className="mt-3 text-sm text-neutral-600 md:text-base">
          นักเรียนบูธแคมป์ Full Stack Developer ที่หลงรักการสร้างเว็บ
          ชอบเขียนเล่าสิ่งที่เรียนรู้ทั้งเรื่อง Frontend, Backend และเส้นทางการเรียนโค้ด
        </p>
        <p className="mt-3 text-sm text-neutral-600 md:text-base">
          เมื่อไม่ได้เขียนโค้ด ก็ใช้เวลาแชร์เคล็ดลับให้เพื่อนๆ ที่กำลังเริ่มต้นเหมือนกัน
        </p>
      </div>
    </section>
  )
}

export default HeroSection
