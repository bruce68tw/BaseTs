import moment from "moment";
import _Ajax from './_Ajax';

export interface DtColDef {
    className?: string;
    targets?: string;
    type?: string;
    orderable?: boolean;
    orderSequence?: string[];
    [key: string]: any;
}

/*
//declare const $: any;
declare const window: any;
declare const location: any;
declare const alert: (msg: any) => void;
declare const moment: {
    locale: (lang: string) => void;
};
declare const _leftmenu: {
    init: () => void;
};
declare const _pjax: {
    init: (selector: string) => void;
};
declare const _tool: {
    init: () => void;
    xWork: any;
};
declare const _ajax: {
    getStrA: (url: string, data: any, callback: (msg: string) => void) => Promise<void>;
};
declare const _input: {
    getO: (obj: any) => any;
};
declare const _obj: {
    show: (obj: any) => void;
    hide: (obj: any) => void;
};
*/

export default class _Fun {
    // #region constant (big camel) ===
    public static readonly MmDateFmt: string = 'YYYY/MM/DD';
    public static readonly MmDtFmt: string = 'YYYY/MM/DD HH:mm:ss';
    public static readonly FidErrorMsg: string = '_ErrorMsg';
    public static readonly PreBrError: string = 'B:';
    public static readonly CssFlag: string = 'x-flag';
    public static readonly HideRwd: string = 'x-hide-rwd';
    // #endregion

    // variables
    public static locale: string = 'zh-TW';
    public static maxFileSize: number = 50971520;
    public static isRwd: boolean = false;
    public static pageRows: number = 10;
    public static userId: string = '';
    public static nowDom: any = '';
    public static lengthMenu: number[] = [10, 20, 50, 100];

    // mid variables
    public static data: Record<string, any> = {};

    // datatables column define default values
    public static dtColDef: DtColDef = {
        className: 'x-center',
        targets: '_all',
        type: 'string',
        orderable: false,
        orderSequence: ['asc', 'desc'],
    };

    /**
     * initial
     * param {string} locale
     * param {string} pjaxArea Filter
     */
    public static init(locale: string): void {
        _Fun.locale = locale;
        _leftmenu.init();
        _pjax.init('.x-main-right');
        _tool.init();
        moment.locale(_Fun.locale);

        var body = $('body');
        _Fun.setEvent(body, 'click');
        _Fun.setEvent(body, 'change');

        $.ajaxSetup({
            headers: {
                'RequestVerificationToken': $('meta[name="csrf-token"]').attr('content')
            }
        });
    }

    public static async onHelloA(): Promise<void> {
        await _ajax.getStrA('../Fun/Hello', null, function (msg: string) {
            alert(msg);
        });
    }

    public static getMe(): any {
        return $(_Fun.nowDom);
    }

    public static getMeElm(): any {
        return _Fun.nowDom;
    }

    public static getMeValue(): any {
        return _input.getO($(_Fun.nowDom));
    }

    /**
     * 註冊事件, 避免使用inline script for CSRF
     * param {object} box 容器
     * param {string} eventName name(不含on)
     */
    public static setEvent(box: any, eventName: string): void {
        var event2 = 'on' + eventName;
        box.on(eventName, `[data-${event2}]`, function (this: any) {
            _Fun.nowDom = this;

            var me = $(this);
            const fnPath = me.data(event2);
            var argsStr = me.data("args");
            argsStr = (argsStr == null) ? "" : argsStr.toString();
            const args = argsStr ? argsStr.split(",") : [];

            const parts = fnPath.split(".");
            let obj = window;
            for (let i = 0; i < parts.length - 1; i++) {
                obj = obj[parts[i]];
            }
            const fnName = parts[parts.length - 1];
            const fn = obj[fnName];

            if (typeof fn === "function") {
                fn.apply(obj, args);
            } else {
                console.warn(`Function ${fnPath} not found`);
            }
        });
    }

    /**
     * get default value if need
     * param val {object} checked value
     * param defVal {object} default value to return if need
     */
    public static default(val: unknown, defVal: unknown): unknown {
        return (val == null) ? defVal : val;
    }

    public static hasValue(obj: unknown): boolean {
        return !(obj == null);
    }

    public static async onSetLocaleA(code: string): Promise<void> {
        await _ajax.getStrA('../Fun/SetLocale', { code: code }, function (msg: string) {
            location.reload();
        });
    }

    public static block(obj?: unknown): void {
        _obj.show(_tool.xWork);
    }

    public static unBlock(obj?: unknown): void {
        _obj.hide(_tool.xWork);
    }
}