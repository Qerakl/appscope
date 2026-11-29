import { site } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Политика конфиденциальности",
  description:
    "Какие данные обрабатывает сайт appscope.ru и как проходит покупка шаблона через Telegram.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold">
        Политика конфиденциальности
      </h1>
      <p className="mt-2 text-sm text-ink/55">
        Редакция для первого релиза витрины {site.siteName}. Перед публичной
        выкладкой владелец сверяет текст с фактической аналитикой и контактами.
      </p>

      <div className="mt-8 space-y-6 text-ink/85 leading-relaxed">
        <section>
          <h2 className="font-display text-xl font-semibold text-ink">1. Кто мы</h2>
          <p className="mt-2">
            Сайт {site.domain} — публичная витрина цифровых шаблонов. Оператор
            сайта — владелец домена appscope.ru. Контакт поддержки:{" "}
            <a href={site.supportUrl} className="text-blue hover:underline" rel="noopener noreferrer">
              {site.supportLabel}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            2. Какие данные обрабатываются
          </h2>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>
              На сайте нет регистрации, корзины и сбора почты. Почта для доступа
              к личной копии запрашивается в Telegram-боте после оплаты и не
              вводится в формы на сайте.
            </li>
            <li>
              Технические логи веб-сервера (IP, user-agent, URL) могут храниться
              у хостинг-провайдера в объёме, нужном для работоспособности и
              защиты.
            </li>
            <li>
              Если подключена согласованная аналитика, обрабатываются обезличенные
              события просмотра страниц и клика по кнопке покупки без адреса
              почты и платёжных данных.
            </li>
            <li>
              Оплата и выдача копии выполняются вне сайта (Telegram / платёжный
              провайдер). Их обработка регулируется правилами соответствующих
              сервисов.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            3. Цели обработки
          </h2>
          <p className="mt-2">
            Показ витрины, измерение интереса к шаблону, ответ на обращения в
            поддержку, исполнение договора купли-продажи цифрового товара через
            бота.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">4. Cookies</h2>
          <p className="mt-2">
            Сайт первого релиза не ставит маркетинговые cookies. При подключении
            счётчика список cookies будет обновлён на этой странице до включения
            счётчика в прод.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">5. Передача третьим лицам</h2>
          <p className="mt-2">
            Данные могут обрабатываться хостингом, Telegram и платёжным
            провайдером в объёме, необходимом для работы сервиса. Мы не продаём
            персональные данные.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">6. Контакт</h2>
          <p className="mt-2">
            Вопросы по персональным данным:{" "}
            <a href={site.supportUrl} className="text-blue hover:underline" rel="noopener noreferrer">
              {site.supportUrl}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
