import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment.development";

@Injectable()
export class ServicePersonas {
    constructor(private _http: HttpClient){}

    getPersonas(): Promise<any> {
        let urlApi = environment.urlPersonas;
        let request = "api/Personas";
        let promise = new Promise((resolve) => {
            this._http.get(urlApi + request).subscribe(response => {
                resolve(response)
            })
        })
        return promise
    }
}