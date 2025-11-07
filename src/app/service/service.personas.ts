import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment.development";
import axios from "axios";

@Injectable()
export class ServicePersonas {
    constructor(private _http: HttpClient) { }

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

    getPersonasAxios(): Promise<any> {
        let promise = new Promise((resolve) => {
            let urlApi = environment.urlPersonas;
            let request = "api/Personas";
            axios.get(urlApi + request).then(response => {
                resolve(response.data)
            })
        })
        return promise
    }
    
    getPersonasFetch(): Promise<any> {
        return new Promise((resolve) => {
            let urlApi = environment.urlPersonas;
            let request = "api/Personas";
            fetch(urlApi + request).then(response => response.json()).then(response => {
                resolve(response);
            })
        })
    }
}