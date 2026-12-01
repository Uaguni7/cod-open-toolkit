# COD Open Toolkit

A free, dependency-free cash-on-delivery (COD) profitability calculator for e-commerce sellers, with English and Arabic interfaces and right-to-left support.

## Why this exists
Many small sellers estimate profitability from leads or confirmed orders instead of successful deliveries. This project models the full funnel and incorporates the cost of failed deliveries. It is an independent early-stage project, not affiliated with any logistics provider. No adoption metrics are claimed.

## Run locally
Requires Python 3 (for a local HTTP server) and Node.js 20+ (for tests). No package installation is needed.

```sh
python -m http.server 8000
```

Open http://localhost:8000 in your browser. Run `npm test` to test the calculation engine.

## Calculations
- Confirmed = leads × confirmation rate.
- Delivered = confirmed × conditional delivery rate.
- Failed = confirmed − delivered.
- Revenue = delivered × revenue per successful delivery.
- Advertising = leads × cost per lead.
- Product and operations = confirmed × confirmation fee + delivered × (product cost + successful delivery fee) + failed × failed delivery fee.
- Total cost = advertising + product and operations + overhead.
- Profit = revenue − total cost.
- Profit margin = profit / revenue; ROI = profit / total cost.
- Break-even CPL = (revenue − product and operations − overhead) / leads. A negative result means the assumed operation loses money even with free advertising.
- Advertising CPA = advertising / delivered.

Undefined ratios are displayed as a dash. Rates are percentages. Expected order counts can be fractional; values are rounded only for display. All monetary inputs must use the same currency; selection changes formatting, not exchange rates. Failed orders assume recoverable product inventory. Enter nonrecoverable costs, taxes, returns and additional charges as appropriate in overhead. This is a planning model, not an accounting system. No information is transmitted or persisted by the application.

## Publish on GitHub Pages
In the repository, open Settings → Pages. Select Deploy from a branch, main, / (root), then Save. Check the Pages deployment and open the URL reported by GitHub.

## Roadmap
The current release is a calculator MVP. Future proposals include CSV imports, advertising creative comparison, scenario comparison and inventory analytics. These features are not implemented yet. Please open issues with synthetic examples, never confidential business or customer information.

## Arabic | العربية
أداة مجانية ومفتوحة المصدر لتقدير ربحية التجارة الإلكترونية بنظام الدفع عند الاستلام. تحسب الإيرادات، تكاليف الإعلان، تكلفة الطلبات المؤكدة والطلبات المسلمة والفاشلة، هامش الربح وتكلفة الإعلان عند نقطة التعادل. نسبة التسليم محسوبة من الطلبات المؤكدة. شغّل الخادم المحلي بالأمر الموضح أعلاه، ثم افتح الصفحة في المتصفح واختر العربية. جميع الحسابات محلية ولا تُرسل بياناتك إلى أي خادم.

## License
MIT. See LICENSE.
