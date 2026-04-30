import { Layout } from "@/components/layout/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

const Privacy = () => {
  const { language } = useLanguage();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-28 lg:py-36 gradient-washi relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-xs tracking-[0.4em] text-primary/70 mb-6 block uppercase">
              PRIVACY POLICY
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-light text-foreground">
              {language === "ja" ? "プライバシーポリシー" : "Privacy Policy"}
            </h1>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <div className="bg-card rounded-lg p-8 lg:p-12 shadow-soft border border-border/30">
              <p className="text-muted-foreground leading-relaxed mb-10 text-sm font-light">
                株式会社WFF（以下、「当社」といいます。）は、当社が提供する各種サービス（以下、「本サービス」といいます。）におけるユーザーの個人情報の取扱いについて、以下のとおりプライバシーポリシー（以下、「本ポリシー」といいます。）を定めます。
              </p>

              <div className="space-y-10">
                {/* 第1条 */}
                <section>
                  <h2 className="text-lg font-display font-medium text-foreground mb-4">
                    第1条（個人情報）
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-sm font-light">
                    「個人情報」とは、個人情報の保護に関する法律（以下、「個人情報保護法」といいます。）に定義される「個人情報」を指します。これには、氏名、生年月日、住所、電話番号、連絡先、その他の記述等により特定の個人を識別できる情報、および容貌、指紋、声紋にかかるデータ、健康保険の被保険者記号・番号などの「個人識別符号」が含まれます。
                  </p>
                </section>

                {/* 第2条 */}
                <section>
                  <h2 className="text-lg font-display font-medium text-foreground mb-4">
                    第2条（収集する情報の範囲）
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4 text-sm font-light">
                    当社は、本サービスの利用にあたり、以下の情報を適正かつ公正な手段により取得します。
                  </p>
                  <div className="space-y-4 text-sm text-muted-foreground font-light">
                    <div>
                      <p className="font-medium text-foreground mb-2">1. ユーザーから直接提供される情報</p>
                      <p className="pl-4">氏名、住所、電話番号、メールアドレス、ログインID、ニックネーム、本人確認書類、取引および決済状況に関する情報、その他入力フォームを通じて提供される情報。</p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-2">2. 自動的に収集される情報（技術情報）</p>
                      <p className="pl-4">端末情報、ログ情報、Cookie、位置情報、広告識別子、およびサービス利用に必要な固有識別子、サービス利用履歴等のデータ。</p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-2">3. 外部連携情報</p>
                      <p className="pl-4">ユーザーが外部サービス（SNSおよび第三者が提供する認証サービス等）との連携を許可した場合に、当該サービスから開示される情報。</p>
                    </div>
                  </div>
                </section>

                {/* 第3条 */}
                <section>
                  <h2 className="text-lg font-display font-medium text-foreground mb-4">
                    第3条（利用目的）
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4 text-sm font-light">
                    当社は、取得した個人情報を以下の目的で利用します。
                  </p>
                  <ol className="list-decimal list-inside text-muted-foreground space-y-2 text-sm font-light pl-2">
                    <li>本サービスの提供、本人確認、および利用料金の請求のため</li>
                    <li>本サービスの維持、改善、およびAI（人工知能）の学習・精度向上のため（ただし、特定の個人を識別可能な状態でそのまま出力するなど、ユーザーの権利利益を不当に侵害する方法での利用を行いません）</li>
                    <li>ユーザーの行動履歴や属性に基づいたマーケティング、広告配信のため</li>
                    <li>本サービスに関するご案内、お問い合わせ対応、および不正利用防止のため</li>
                    <li>個人を特定できない形式に加工した統計データを作成し、分析、研究、または第三者への提供を行うため</li>
                    <li>上記の利用目的に付随する目的</li>
                  </ol>
                </section>

                {/* 第4条 */}
                <section>
                  <h2 className="text-lg font-display font-medium text-foreground mb-4">
                    第4条（第三者提供）
                  </h2>
                  <div className="space-y-4 text-sm text-muted-foreground font-light">
                    <p>1. 当社は、次に掲げる場合を除き、あらかじめユーザーの同意を得ることなく、第三者に個人情報を提供することはありません。ただし、個人情報保護法その他の法令で認められる場合を除きます。</p>
                    <ul className="list-disc list-inside pl-4 space-y-2">
                      <li>人の生命、身体または財産の保護のために必要がある場合であって、本人の同意を得ることが困難であるとき</li>
                      <li>公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合であって、本人の同意を得ることが困難であるとき</li>
                      <li>国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合であって、本人の同意を得ることにより当該事務の遂行に支障を及ぼすおそれがあるとき</li>
                      <li>あらかじめ次の事項を告知または公表し、かつ当社が個人情報保護委員会に届出をした場合
                        <ul className="list-disc list-inside pl-4 mt-2 space-y-1">
                          <li>利用目的に第三者への提供を含むこと</li>
                          <li>提供される個人データの項目</li>
                          <li>提供の手段または方法</li>
                          <li>本人の求めに応じて個人データの第三者への提供を停止すること</li>
                          <li>本人の求めを受け付ける方法</li>
                        </ul>
                      </li>
                    </ul>
                    <p>2. 前項の定めにかかわらず、次に掲げる場合には、当該情報の提供先は第三者に該当しないものとします。</p>
                    <ul className="list-disc list-inside pl-4 space-y-2">
                      <li>当社が利用目的の達成に必要な範囲内において、個人情報の取扱いの全部または一部を委託する場合（外国にあるクラウドサービス事業者等への委託を含みます）</li>
                      <li>合併その他の事由による事業承継に伴って個人情報が提供される場合</li>
                      <li>個人情報を特定の者との間で共同利用する場合であって、その旨および共同利用される個人情報の項目、共同利用する者の範囲、利用目的ならびに当該個人情報の管理について責任を有する者の氏名または名称を、あらかじめ本人に通知し、または本人が容易に知り得る状態に置いた場合</li>
                    </ul>
                  </div>
                </section>

                {/* 第5条 */}
                <section>
                  <h2 className="text-lg font-display font-medium text-foreground mb-4">
                    第5条（共同利用）
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-sm font-light">
                    当社は、今後設立される当社のグループ会社および提携先企業との間で、第3条に定める利用目的の範囲内において、個人データ（氏名、住所、電話番号、メールアドレス、利用履歴等）を共同利用する場合があります。この場合、当該個人データの管理責任者は当社とします（なお、当社は、共同利用先においても当社と同等の安全管理措置が講じられるよう、契約等を通じて必要かつ適切な監督を行います）。
                  </p>
                </section>

                {/* 第6条 */}
                <section>
                  <h2 className="text-lg font-display font-medium text-foreground mb-4">
                    第6条（加工情報の取扱い）
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-sm font-light">
                    当社は、収集した個人情報をもとに、特定の個人を識別できないように加工した情報（匿名加工情報・仮名加工情報）を作成し、これを利用または第三者に提供することがあります。なお、当社は、匿名加工情報を作成または第三者に提供するときは、法令の定めに従い、当該情報に含まれる情報の項目等を公表します。
                  </p>
                </section>

                {/* 第7条 */}
                <section>
                  <h2 className="text-lg font-display font-medium text-foreground mb-4">
                    第7条（安全管理措置）
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-sm font-light">
                    当社は、取り扱う個人データの漏えい、滅失またはき損の防止、その他の個人データの安全管理のために、法令およびガイドラインに従い、組織的、人的、物理的、かつ技術的な安全管理措置を講じ、その継続的な改善に努めます。
                  </p>
                </section>

                {/* 第8条 */}
                <section>
                  <h2 className="text-lg font-display font-medium text-foreground mb-4">
                    第8条（個人情報の開示・訂正・利用停止等）
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-sm font-light">
                    当社は、ユーザー本人から個人情報の開示、訂正、追加、削除、利用停止等を求められたときは、本人確認を行った上で、当社所定の手続きに従い、遅滞なく対応します。ただし、個人情報保護法その他の法令により、当社が開示等の義務を負わない場合は、この限りではありません。なお、開示等の手続きにおいて所定の手数料を申し受ける場合があります。
                  </p>
                </section>

                {/* 第9条 */}
                <section>
                  <h2 className="text-lg font-display font-medium text-foreground mb-4">
                    第9条（お問い合わせ窓口）
                  </h2>
                  <div className="text-muted-foreground text-sm font-light space-y-2">
                    <p>本ポリシーに関するお問い合わせは、下記の窓口までお願いいたします。</p>
                    <address className="not-italic pl-4 space-y-1">
                      <p>住所：〒135-0091 東京都港区台場1-5-1</p>
                      <p>社名：株式会社WFF</p>
                      <p>メールアドレス：<a href="mailto:info@wffinc.co.jp" className="text-primary hover:underline">info@wffinc.co.jp</a></p>
                    </address>
                  </div>
                </section>

                {/* 第10条 */}
                <section>
                  <h2 className="text-lg font-display font-medium text-foreground mb-4">
                    第10条（改定）
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-sm font-light">
                    当社は、必要に応じて本ポリシーを変更します。変更後の本ポリシーは、当社ウェブサイトに掲載した時点から効力を生じるものとします。
                  </p>
                </section>
              </div>

              <div className="mt-12 pt-8 border-t border-border/30">
                <p className="text-sm text-muted-foreground/60 text-right font-light">
                  制定日：2026年2月6日
                  <br />
                  株式会社WFF
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
