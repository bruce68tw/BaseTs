import _Modal from '../Services/_Modal';
import _Obj from '../Services/_Obj';
import _iTextarea from '../Services/_iTextarea';
import _Btn from '../Services/_Btn';

export default class _Tool {
    // constant
    // msg text
    static readonly FltMsgText: string = '.xd-msg';

    // variables for ansA
    static ansStatus: boolean = false;
    static fnResolve: ((value: boolean) => void) | null = null;

    static xMsg: any;
    static xAns: any;
    static xAnsA: any;
    static xAlert: any;
    static xArea: any;
    static xImage: any;
    static xWork: any;

    private static _fnOnMsgClose: (() => void) | null | undefined = null;
    private static _fnOnAnsYes: (() => void) | null | undefined = null;
    private static _fnOnAnsNo: (() => void) | null | undefined = null;
    private static _fnOnAreaYes: ((value: string) => void) | null | undefined = null;

    static init(): void {
        // alert
        _Tool.xMsg = $('#xMsg');      // 使用id
        _Tool.xAns = $('#xAns');      // 使用id
        _Tool.xAnsA = $('#xAnsA');    // 使用id, 非同步
        _Tool.xAlert = $('.x-alert');
        _Tool.xArea = $('.x-area');
        _Tool.xImage = $('.x-image');
        _Tool.xWork = $('.x-work');
    }

    /**
     * show message box
     * @param msg html or string
     * @param fnClose callback function
     */
    static msg(msg: string, fnClose?: () => void): void {
        const box = _Tool.xMsg;
        box.find(_Tool.FltMsgText).html(msg);
        _modal.show(box);

        // set callback
        _Tool._fnOnMsgClose = fnClose;
    }

    /**
     * show confirmation 
     * @param msg
     * @param fnYes
     * @param fnNo
     */
    static ans(msg: string, fnYes?: () => void, fnNo?: () => void): void {
        const box = _Tool.xAns;
        box.find(_Tool.FltMsgText).html(msg);
        _modal.show(box);

        // set callback
        _Tool._fnOnAnsYes = fnYes;
        _Tool._fnOnAnsNo = (fnNo === undefined) ? null : fnNo;
    }

    /**
     * 非同步方式, 比callback function(promise)方便
     * show confirmation 
     * @param msg
     * @return yes/no
     */
    static async ansA(msg: string): Promise<boolean> {
        const box = _Tool.xAnsA;
        box.find(_Tool.FltMsgText).html(msg);
        _modal.show(box);

        return new Promise<boolean>((resolve) => {
            // reset flag, 防止重複 resolve
            _Tool.ansStatus = false;
            _Tool.fnResolve = resolve;
        });
    }

    // called by ansA yes/no onclick event
    static onAnsA(value: string | number): void {
        if (_Tool.ansStatus) return;

        _Tool.ansStatus = true;
        _modal.hide(_Tool.xAnsA);
        if (_Tool.fnResolve) {
            _Tool.fnResolve(value == 1);
        }
    }

    /**
     * show alert(auto close), use bootstrap alert
     * @param msg
     * @param color default blue, R(red)
     */
    static alert(msg: string, color?: string): void {
        const box = _Tool.xAlert;
        box.find(_Tool.FltMsgText).text(msg);
        box.fadeIn(500, function () {
            _obj.show(box);
            setTimeout(function () {
                _Tool.onAlertClose();
            }, 5000);   // show 5 seconds
        });
    }

    // ??show waiting
    static showWait(): void {
        _obj.show(_Tool.xAlert);
    }

    // ??
    static hideWait(): void {
        _obj.hide(_Tool.xAlert);
    }

    /**
     * show textarea editor
     * @param title modal title
     * @param value textarea value
     * @param isEdit true:edit, false:readonly
     * @param fnOk function of onOk
     */
    static showArea(title: string, value: string, isEdit: boolean, fnOk?: (val: string) => void): void {
        // set title
        const box = _Tool.xArea;
        box.find('.modal-title').text(title);

        // get value & yes button status
        const obj = box.find('textarea');
        obj.val(value);
        _iTextarea.setEditO(obj, isEdit);
        _btn.setEdit(box.find('.xd-yes'), isEdit);

        // set callback function
        if (isEdit) {
            _Tool._fnOnAreaYes = fnOk;
        }

        // show modal
        _modal.show(box);
    }

    static onAreaYes(): void {
        const box = _Tool.xArea;
        if (_Tool._fnOnAreaYes) {
            _modal.hide(box);
            const value = box.find('textarea').val() as string;
            _Tool._fnOnAreaYes(value);
        }
    }

    /**
     * show image modal
     * @param fileName image file name without path
     * @param imageSrc image src
     */ 
    static showImage(fileName: string, imageSrc: string): void {
        const box = _Tool.xImage;
        box.find('img').attr('src', imageSrc);
        box.find('label').text(fileName);
        _modal.show(box);
    }

    /**
     * onclick alert close button
     */
    static onAlertClose(): void {
        const box = _Tool.xAlert;
        box.fadeOut(500, function () {
            _obj.hide(box);
        });
    }

    /**
     * triggered when user click confirmation yes button
     * called by XgAnsHelper
     */
    static onAnsYes(): void {
        if (_Tool._fnOnAnsYes) {
            _modal.hide(_Tool.xAns);
            _Tool._fnOnAnsYes();
        }
    }

    static onAnsNo(): void {
        if (_Tool._fnOnAnsNo) {
            _Tool._fnOnAnsNo();
        }
        _modal.hide(_Tool.xAns);
    }

    static onMsgClose(): void {
        if (_Tool._fnOnMsgClose) {
            _Tool._fnOnMsgClose();
        }
        _modal.hide(_Tool.xMsg);
    }
}