const DocMenuConfig = [
    {
        label: "پیشخوان",
        route: "/dashboard",
    },
    {
        label: " سپرده",
        route: '/deposit',
        svgIcon: "../media/icons/duotune/art/art002.svg",
        icon: "bi bi-wallet-fill",
        items: [
            {
                label: "لیست سپرده ها",
                route: "/list",
            },
            {
                label: "انتقال وجه",
                route: "/money-money-transfer/1",
            },
            {
                label: "گزارش انتقال وجه",
                route: "/report"
            },
            {
                label: "گردش سپرده",
                route: "/statement"
            },
            {
                label: "دریافت شماره شبا",
                route: "/get-iban-number"
            },


        ]
    },
    {
        label: " کارت",
        route: '',
        svgIcon: "../media/icons/duotune/art/art002.svg",
        icon: "bi bi-credit-card",
        items: [
            {
                label: "لیست کارت ها",
                route: "/cards",
            },
            {
                label: "کارت به کارت",
                route: "/money-money-transfer/2",
            },
            {
                label: "درخواست صدور کارت",
                route: "/card-issuance",
            },
            {
                label: "فعال سازی کارت",
                route: "/card-activation",
            },
        ]
    },
    {
        label: " تسهیلات",
        route: '/loans',
        svgIcon: "../media/icons/duotune/art/art002.svg",
        icon: "bi bi-credit-card-2-front",
        items: [
            {
                label: "لیست تسهیلات",
                route: "/lists",
            },
            {
                label: "تسهیلات در انتظار",
                route: "/current-loan",
            },
            {
                label: "تعهدات در انتظار",
                route: "/current-guaranties",
            },
            // {
            //   label: "تسهیلات امتیازی",
            //   route: "/privilege-loan",
            // },
            {
                label: "پرداخت اقساط",
                route: "/pay-installments",
            },
            {
                label: "تعهدات",
                route: "/guarantee",
            }

        ]
    },
    {
        label: "خرید اعتباری (همیان)",
        route: '/settings',
        svgIcon: "../media/icons/duotune/art/art002.svg",
        icon: "bi bi-basket",
        items: [
            {
                label: "گزارش اعتبار مصرف شده",
                route: "/used-credit-report",
            },
            {
                label: "گزارش پذیرنده",
                route: "/accept-report",
            }
        ]
    },
    {
        label: "تنظیمات",
        route: '/settings',
        svgIcon: "../media/icons/duotune/art/art002.svg",
        icon: "bi bi-gear",
        items: [
            {
                label: "پروفایل",
                route: "/profile",
            },
            // {
            //   label: "دریافت امضاء",
            //   route: "/signature",
            // },
            {
                label: "تغییر رمز عبور",
                route: "/chang-password",
            }
        ]
    }

];

export default DocMenuConfig;
