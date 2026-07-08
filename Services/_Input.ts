import _Obj from './_Obj';
import _Var from './_Var';
import _Str from './_Str';
import _Date from './_Date';
import InputTypeEstr from '../Enums/InputTypeEstr';

//todo
declare const _itext: { getO(obj: any): any; setO(obj: any, val: any): void; };
declare const _itextarea: { getO(obj: any): any; setO(obj: any, val: any): void; };
declare const _icheck: { getO(obj: any): any; setO(obj: any, val: any): void; };
declare const _iradio: { getO(obj: any, box?: unknown): any; setO(obj: any, val: any, box?: unknown): void; getObj(fid: string, box?: unknown): any; };
declare const _iselect: { getO(obj: any): any; setO(obj: any, val: any): void; };
declare const _idate: { getO(obj: any): any; setO(obj: any, val: any): any; };
declare const _idt: { getO(obj: any): any; setO(obj: any, val: any): any; };
declare const _ifile: { getO(obj: any): any; setO(obj: any, val: any): void; };
declare const _ihtml: { getO(obj: any): any; setO(obj: any, val: any): void; };
declare const _iread: { getO(obj: any): any; setO(obj: any, val: any): void; };
declare const _ilink: { getO(obj: any): any; setO(obj: any, val: any): any; };

export default class _Input {

    public static isRadio(ftype: string): boolean {
        return (ftype === InputTypeEstr.Radio);
    }

    //get input value
    public static get(fid: string, box?: unknown): any {
        return _Input.getO(_Obj.get(fid, box), box);
    }

    /**
     * get input value by object
     * param obj {object}
     * param type {string} (optional) data-type
     * return input value
     */ 
    public static getO(obj: any, box?: unknown, type?: string): any {
        type = type || _Input.getType(obj);
        switch (type) {
            case InputTypeEstr.Text:
                return _itext.getO(obj);
            case InputTypeEstr.Textarea:
                return _itextarea.getO(obj);
            case InputTypeEstr.Check:
                return _icheck.getO(obj);
            case InputTypeEstr.Radio:
                return _iradio.getO(obj, box);
            case InputTypeEstr.Select:
                return _iselect.getO(obj);
            case InputTypeEstr.Date:
                return _idate.getO(obj);
            case InputTypeEstr.DateTime:
                return _idt.getO(obj);
            case InputTypeEstr.File:
                return _ifile.getO(obj);
            case InputTypeEstr.Html:
                return _ihtml.getO(obj);
            case InputTypeEstr.Read:
                return _iread.getO(obj);
            case InputTypeEstr.Link:
                return _ilink.getO(obj);
            default:
                //text, textarea
                return obj?.val?.();
        }
    }

    public static set(fid: string, value: unknown, box?: unknown): void {
        _Input.setO(_Obj.get(fid, box), value, box);
    }

    /**
     * set input value by object
     * param obj {object}
     * param value {object}
     * param box {object} for radio
     * param type {string} optional, data-type
     */ 
    public static setO(obj: any, value: any, box?: unknown, type?: string): any {
        if (obj == null || !_Var.isPureData(value))
            return;

        type = type || _Input.getType(obj);
        switch (type) {
            case InputTypeEstr.Text:
                _itext.setO(obj, value);
                break;
            case InputTypeEstr.Check:
                _icheck.setO(obj, value);
                break;
            case InputTypeEstr.Radio:
                //此時 obj 為 array
                value = value || '0';
                _iradio.setO(obj, value, box);
                break;
            case InputTypeEstr.Select:
                _iselect.setO(obj, value);
                break;
            case InputTypeEstr.Date:
                return _idate.setO(obj, value);
            case InputTypeEstr.DateTime:
                return _idt.setO(obj, value);
            case InputTypeEstr.File:
                _ifile.setO(obj, value);
                break;
            case InputTypeEstr.Textarea:
                _itextarea.setO(obj, value);
                break;
            case InputTypeEstr.Html:
                _ihtml.setO(obj, value);
                break;
            case InputTypeEstr.Read:
                const format = obj?.data?.('format');
                if (_Str.notEmpty(format) && _Str.notEmpty(_BR[format]))
                    value = _Date.dtsToFormat(value, _BR[format]);
                _iread.setO(obj, value);
                break;
            case InputTypeEstr.Link:
                return _ilink.setO(obj, value);
            default:
                //text
                obj?.val?.(value);
                break;
        }
    }

    /**
     * get input field type
     * 如果obj沒有data-type, 可能存在child
     */ 
    public static getType(obj: any): string | undefined {
        return obj?.attr?.('data-type') ?? obj?.find?.('[data-type]')?.attr?.('data-type');
    }

    /**
     * get object
     * param fid {string}
     * param box {object}
     * param ftype {string} optional
     * return object
     */
    public static getObj(fid: string, box?: unknown, ftype?: string): any {
        ftype = ftype || _Input.getType(_Obj.get(fid, box));
        return _Input.isRadio(ftype ?? '')
            ? _iradio.getObj(fid, box) : _Obj.get(fid, box);
    }

    /**
     * get data-fid of object
     * param obj {object}
     * return fid string
     */
    public static getFid(obj: any): string | undefined {
        return obj?.data?.('fid');
    }

    /**
     * get data-fid string, ex: [data-fid=XXX]
     * param fid {string} optional, if empty means find all inputs with data-fid
     * return {string} filter
     */
    public static fidFilter(fid?: string | null): string {
        return _Str.isEmpty(fid)
            ? '[data-fid]'
            : `[data-fid='${fid}']`;
    }

    public static preFidFilter(fid: string): string {
        return `[data-fid^='${fid}']`;
    }
}

// 為了內部自我參照
//const _Input = _Input;