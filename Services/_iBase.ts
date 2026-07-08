import _Obj from './_Obj';

export default class _iBase {
  /**
   * get value by fid, get -> getF -> getO
   * param fid {string}
   * param box {object}
   * return {string}
   */
  public static get(fid: any, box: any): any {
    return this.getO(_Obj.get(fid, box));
  }

  //get value by id
  public static getD(id: any, box: any): any {
    return this.getO(_Obj.getById(id, box));
  }

  //get value by filter
  public static getF(ft: any, box: any): any {
    return this.getO(_Obj.getByFt(ft, box));
  }

  //get value by object
  public static getO(obj: any): any {
    return obj == null ? null : obj.val();
  }

  //set value, set -> setF -> setO
  public static set(fid: any, value: any, box: any): void {
    this.setO(_Obj.get(fid, box), value);
  }

  public static setD(id: any, value: any, box: any): void {
    this.setO(_Obj.getById(id, box), value);
  }

  public static setF(ft: any, value: any, box: any): void {
    this.setO(_Obj.getByFt(ft, box), value);
  }

  public static setO(obj: any, value: any): void {
    obj.val(value);
  }

  //get input border for show red border
  //default return this, drive class could rewrite.
  public static getBorder(obj: any): any {
    return obj;
  }

  //set edit status
  public static setEdit(fid: any, status: boolean, box: any): void {
    this.setEditO(_Obj.get(fid, box), status);
  }

  public static setEditO(obj: any, status: boolean): void {
    obj.prop('readonly', !status);
  }
}