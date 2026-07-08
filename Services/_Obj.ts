import _Input from './_Input';
import _Var from './_Var';

export default class _Obj {
  public static setEdit(obj: any, status: boolean): void {
    obj.prop('disabled', !status);
  }

  /**
   * get object by name for input field
   */
  public static get(fid: string, box: any): any {
    return _Obj.getByFt(_Input.fidFilter(fid), box);
  }

  /**
   * getF -> getByFt
   * get object by filter string
   */
  public static getByFt(ft: string, box: any): any {
    const obj = box.find(ft);
    if (obj.length === 0) {
      return null;
    } else {
      return obj;
    }
  }

  /**
   * for none input object
   * get object by id for none input field, like button
   */
  public static getById(id: string, box: any): any {
    return _Obj.getByFt('#' + id, box);
  }

  public static getByPreFid(id: string, box: any): any {
    return _Obj.getByFt('#' + id, box);
  }

  //以下function都傳入object
  /**
   * get id of object
   */
  public static getId(obj: any): string {
    return (obj && obj.length > 0) ? (obj.attr('id') || '') : '';
  }

  /**
   * get name of object
   */
  public static getName(obj: any): string {
    return (obj && obj.length > 0) ? (obj.attr('name') || '') : '';
  }

  /**
   * check object is visible or not
   */
  public static isShow(obj: any): boolean {
    return obj.is(':visible');
  }

  /**
   * check object existed or not
   */
  public static isEmpty(obj: any): boolean {
    return (obj == null || obj.length === 0);
  }

  /**
   * isExist -> notEmpty
   * check object existed or not
   */
  public static notEmpty(obj: any): boolean {
    return !_Obj.isEmpty(obj);
  }

  /**
   * check object has attribute or not
   * return boolean
   */
  public static hasAttr(obj: any, attr: string): any {
    return obj.attr(attr);
  }

  //如果使用show()/hide()會動態寫入 inline style, 造成CSRF !!
  public static show(obj: any): void {
    obj.removeClass('d-none');
  }

  public static hide(obj: any): void {
    obj.addClass('d-none');
  }

  //status可能傳入文字!!
  public static showByStatus(obj: any, status: any): void {
    if (_Var.toBool(status)) {
      _Obj.show(obj);
    } else {
      _Obj.hide(obj);
    }
  }

  //如果data-屬性不存在會傳回''
  public static getData(obj: any, fid: string): string {
    return obj.attr('data-' + fid) || '';
  }

  /**
   * jquery data() 只寫入 jquery 暫存, 不寫入 DOM !!
   * param {object} obj
   * param {string} fid
   * param {string} value
   */
  public static setData(obj: any, fid: string, value: string): void {
    obj.attr('data-' + fid, value);
  }

  //傳回小寫tagName
  public static tagName(obj: any): string {
    return obj[0].tagName.toLowerCase();
  }

  //rename css class
  public static renameCss(obj: any, oldCss: string, newCss: string): void {
    obj.removeClass(oldCss).addClass(newCss);
  }
}