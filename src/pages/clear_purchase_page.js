// Copyright (c) 2023 - Present, Bry Onyoni
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT. IN NO EVENT
// SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR
// OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
// IN THE SOFTWARE.
import React, { Component } from 'react';
import ViewGroups from './../components/view_groups'
import Tags from './../components/tags';
import TextInput from './../components/text_input';
import QRCode from "react-qr-code";


var bigInt = require("big-integer");

function bgN(number, power) {
  return bigInt((number+"e"+power)).toString();
}

function number_with_commas(x) {
    if(x == null) x = '';
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function makeid(length) {
    let result = '';
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    let counter = 0;
    while (counter < length) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
      counter += 1;
    }
    return result;
}

function start_and_end(str) {
  if (str.length > 35) {
    return str.substr(0, 20) + '...' + str.substr(str.length-10, str.length);
  }
  return str;
}

class ClearPurchasePage extends Component {
    
    state = {
        selected: 0, id: makeid(8), order_data:{'variant_id':''}, order_storefront:{ipfs:{variants:[]}}, client_type: 'order_owner', clear_purchase_title_tags_object: this.get_verify_signature_title_tags_object(), received_signature: '', signature_data:''
    };
 

    get_verify_signature_title_tags_object(){
         return{
            'i':{
                active:'e', 
            },
            'e':[
                ['xor','',0], ['e',this.props.app_state.loc['1059']/* 'verify-signature' */], [1]
            ],
        };
    }


    get_generate_signature_title_tag_object(){
        return{
            'i':{
                active:'e', 
            },
            'e':[
                ['xor','',0], ['e',this.props.app_state.loc['1060']/* 'generate-signature' */], [1]
            ],
        };
    }


    render(){
        return(
            <div style={{'padding':'10px 10px 0px 10px'}}>
                {/* <div className="row">
                    <div className="col-11" style={{'padding': '0px 0px 0px 10px'}}>
                        <Tags font={this.props.app_state.font} page_tags_object={this.state.clear_purchase_title_tags_object} tag_size={'l'} when_tags_updated={this.when_clear_purchase_title_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    </div>
                    <div className="col-1" style={{'padding': '0px 0px 0px 0px'}}>
                        {this.render_finish_button_if_storefront_owner()}
                    </div>
                </div>


                {this.render_everything()} */}


                <div style={{'display': 'flex','flex-direction': 'row','margin':'0px 0px 0px 0px', width: this.props.app_state.width-20}}>
                    <div style={{'padding': '0px 0px 0px 0px', width:this.props.app_state.width-(50+(this.props.app_state.rounded_edges == this.props.app_state.loc['1593li']/* sharp */ ? 0 : 5))}}>
                        <Tags font={this.props.app_state.font} page_tags_object={this.state.clear_purchase_title_tags_object} tag_size={'l'} when_tags_updated={this.when_clear_purchase_title_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    </div>
                    <div style={{'padding': '0px 0px 0px 0px', width:30}}>
                        {this.render_finish_button_if_storefront_owner()}
                    </div>
                </div>
                
                <div style={{'margin':'0px 0px 0px 0px', overflow: 'auto', maxHeight: this.props.height-120}}>
                    <div style={{'width':'98%'}}>
                        {this.render_everything()} 
                    </div>
                </div>

            </div>
        )
    }


    render_finish_button_if_storefront_owner(){
        if(this.state.client_type == 'storefront_owner'){
            return(
                <div className="text-end" style={{'padding': '0px 10px 0px 0px'}} >
                    <div className="text-end" onClick={()=>this.finish_clearing_purchase_action()}>
                        {this.render_detail_item('17', {'src':this.props.theme['close'], 'style': { height:36, width:'auto' }})}
                    </div>
                </div>
            )
        }
    }

    when_clear_purchase_title_tags_object_updated(tag_obj){
        this.setState({clear_purchase_title_tags_object: tag_obj})
    }


    render_empty_views(size){
        var items = []
        for(var i=0; i<size; i++){
            items.push(i)
        }
        
        return(
            <div>
                <ul style={{ 'padding': '0px 0px 0px 0px', 'list-style':'none'}}>
                    {items.map((item, index) => (
                        <li style={{'padding': '2px'}}>
                            <div style={{height:60, width:'100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px','padding':'10px 0px 10px 10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                                <div style={{'margin':'10px 20px 10px 0px'}}>
                                    <img src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }


    render_everything(){
        var selected_item = this.get_selected_item(this.state.clear_purchase_title_tags_object, this.state.clear_purchase_title_tags_object['i'].active)

        if(selected_item == this.props.app_state.loc['1060']/* 'generate-signature' */){
            return(
                <div>
                    {this.render_generate_signature_part()}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['1059']/* 'verify-signature' */){
            return(
                <div>
                    {this.verify_signature_part()}
                </div>
            )
        }
    }

    get_selected_item(object, option){
        var selected_item = object[option][2][0]
        var picked_item = object[option][1][selected_item];
        return picked_item
    }




    generate_signature_from_signature_data = async (data) =>{
        var signature_data = await this.props.generate_signature(data)
        this.setState({signature_data: signature_data})
    }


    render_generate_signature_part(){
        var size = this.props.app_state.size

        if(size == 's'){
            return(
                <div>
                    {this.render_generate_signature_data()}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_generate_signature_data()}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_empty_views(3)}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_generate_signature_data()}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_empty_views(3)}
                    </div>
                </div>
                
            )
        }
    }

    render_generate_signature_data(){
        var item = this.state.order_data
        var variant_description = this.get_variant_from_id(item['variant_id'])==null?'':this.get_variant_from_id(item['variant_id'])['variant_description']

        
        return(
            <div>
                {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['1061']/* 'Generate Fulfilment Signature' */, 'details':this.props.app_state.loc['1062']/* 'Create a signature to finalize the fulfilment transaction.' */ })}
                <div style={{height:5}}/>

                {this.render_detail_item('3', {'size':'l', 'title':'Variant ID: '+item['variant_id'], 'details':variant_description})}
                <div style={{height:5}}/>

                {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['1063']/* 'Quantity: ' */+this.format_account_balance_figure(item['purchase_unit_count']), 'title': this.props.app_state.loc['1064']/* 'Sender Account ID: ' */+item['sender_account']+', '+this.get_senders_name2(item['sender_account'])})}
                
                {this.render_detail_item('0')}

                <QRCode
                    size={200}
                    style={{ height: "auto", width: "70%" ,'margin':'0% 0% 0% 15%'}}
                    value={this.state.signature_data}
                    viewBox={`0 0 100 100`}
                />
                <div style={{height:5}}/>
                <p style={{'margin':'5% 0% 0% 44%', 'color':this.props.theme['primary_text_color']}}>{this.props.app_state.loc['1078a']/* Qr Code */}</p>
                <div style={{height:5}}/>
                {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['1065']/* 'Signature' */, 'details':start_and_end(this.state.signature_data) })}
                
                <div style={{'padding': '5px'}} onClick={()=>this.copy_to_clipboard(this.state.signature_data)}>
                    {this.render_detail_item('5',{'text':this.props.app_state.loc['1066']/* 'Copy to Clipboard' */, 'action':''})}
                </div>
                {this.render_detail_item('0')}
                {this.render_signature_requests()}
                
            </div>
        )
    }

    render_signature_requests(){
        const purchase_signature_prompts = this.get_purchase_signature_prompts()
        if(purchase_signature_prompts.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['1078h']/* 'Fulfil Signature Requests.' */, 'details':this.props.app_state.loc['1078i']/* 'If a signature request is sent to your account, it will show here.' */ })}
                    <div style={{height:10}}/>
                    {this.props.app_state.loading_socket_signature_request_response_data == true && (
                        <div>
                            {this.render_detail_item('4', {'text':this.props.app_state.loc['2642cb']/* 'Loading signature requests...' */, 'textsize':'13px', 'font':this.props.app_state.font})}
                        </div>
                    )}
                    <div style={{height:10}}/>
                    {this.render_empty_views(3)}
                </div>
            )
        }else{
            return(
                <div>
                    {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['1078h']/* 'Fulfil Signature Requests.' */, 'details':this.props.app_state.loc['1078j']/* 'Tap on a signature request to respond with the signature shown.' */ })}
                    <div style={{height:10}}/>
                    {purchase_signature_prompts.map((item, index) => (
                        <div onClick={() => this.send_signature_to_request_origin(item)} style={{'padding': '3px 0px 3px 0px'}}>
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['1078g']/* 'from account $' */.replace('$', item['sender_account']), 'details':new Date(item['time']).toLocaleString(), 'size':'l'})}
                        </div>
                    ))}
                </div>
            )
        }
    }

    get_purchase_signature_prompts(){
        const signature_prompts = []
        const item = this.state.order_data
        const purchase_identifier = item['purchase_identifier']
        const received_signature_requests = this.props.app_state.received_signature_requests
        Object.keys(received_signature_requests).forEach(signature_request_id => {
            if(received_signature_requests[signature_request_id]['purchase_identifier'] == purchase_identifier){
                signature_prompts.push(received_signature_requests[signature_request_id])
            }
        });
        return signature_prompts
    }

    get_senders_name2(sender){
        // var object = this.get_mail_items()[this.props.selected_mail_item];
        if(sender == this.props.app_state.user_account_id[this.state.e5]){
            return this.props.app_state.loc['1694']/* You. */
        }else{
            var alias = (this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender] == null ? '' : this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender])
            return alias
        }
    }

    copy_to_clipboard(signature_data){
        navigator.clipboard.writeText(signature_data)
        this.props.notify(this.props.app_state.loc['1067']/* 'copied signature to clipboard!' */, 600)
    }

    get_variant_from_id(variant_id){
        var object = this.state.order_storefront

        for(var i=0; i<object['ipfs'].variants.length; i++){
            if(object['ipfs'].variants[i]['variant_id'] == variant_id){
                return object['ipfs'].variants[i]
            }
        }
    }

    send_signature_to_request_origin(signature_request){
        var item = this.state.order_data
        this.props.emit_new_signature_response(item, signature_request, this.state.signature_data, this.state.order_storefront)
    }



    

    verify_signature_part(){
        var size = this.props.app_state.size

        if(size == 's'){
            return(
                <div>
                    {this.verify_signature_data()}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.verify_signature_data()}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_empty_views(3)}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.verify_signature_data()}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_empty_views(3)}
                    </div>
                </div>
                
            )
        }
    }

    verify_signature_data(){
        var item = this.state.order_data
        var variant_description = this.get_variant_from_id(item['variant_id'])==null?'':this.get_variant_from_id(item['variant_id'])['variant_description']
        
        return(
            <div>
                {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['1068']/* 'Receive Fulfilment Signature' */, 'details':this.props.app_state.loc['1069']/* 'receive a fulfilment signature to verify the items delivery' */ })}
                <div style={{height:5}}/>

                {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['1070']/* 'Variant ID: ' */+item['variant_id'], 'details':variant_description})}
                <div style={{height:5}}/>

                {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['1071']/* 'Quantity: ' */+this.format_account_balance_figure(item['purchase_unit_count']), 'title': this.props.app_state.loc['1072']/* 'Sender Account ID: ' */+item['sender_account']+', '+this.get_senders_name2(item['sender_account'])})}
                <div style={{height:5}}/>
                
                {this.render_detail_item('0')}
                {this.render_qr_code_scanner()}
                {this.render_detail_item('0')}

                {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['1073']/* 'Paste Signature' */, 'details':this.props.app_state.loc['1074']/* 'Alternatively, you can paste the signature in the input field below' */ })}
                <div style={{height:10}}/>

                <TextInput font={this.props.app_state.font} height={70} placeholder={this.props.app_state.loc['1073']/* 'Paste Signature' */} when_text_input_field_changed={this.when_received_signature_changed.bind(this)} text={this.state.received_signature} theme={this.props.theme}/>
                <div style={{height: 10}} theme={this.props.theme}/>

                {this.render_detail_item('4', {'text':start_and_end(this.state.received_signature), 'textsize':'13px', 'font':this.props.app_state.font})}

                {this.render_detail_item('0')}
                {this.render_request_signature_ui()}
            </div>
        )
    }

    render_request_signature_ui(){
        const purchase_signature_prompts = this.get_purchase_signature_responses()
        if(purchase_signature_prompts.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['1078b']/* 'Request Signature.' */, 'details':this.props.app_state.loc['1078c']/* 'You can prompt a signature on their end then add it later.' */ })}
                    <div style={{height:10}}/>
                    <div style={{'padding': '1px'}} onClick={() => this.prompt_signature_from_target()}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['1078b']/* 'Request Signature.' */, 'action':''})}
                    </div>
                    <div style={{height:10}}/>
                    {this.props.app_state.loading_socket_signature_request_response_data == true && (
                        <div>
                            {this.render_detail_item('4', {'text':this.props.app_state.loc['2642cc']/* 'Loading signature responses...' */, 'textsize':'13px', 'font':this.props.app_state.font})}
                        </div>
                    )}
                    <div style={{height:10}}/>
                    {this.render_empty_views(3)}
                </div>
            )
        }else{
            return(
                <div>
                    {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['1078b']/* 'Request Signature.' */, 'details':this.props.app_state.loc['1078c']/* 'You can prompt a signature on their end then add it later.' */ })}
                    <div style={{height:10}}/>
                    <div style={{'padding': '1px'}} onClick={() => this.prompt_signature_from_target()}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['1078b']/* 'Request Signature.' */, 'action':''})}
                    </div>
                    <div style={{height:10}}/>
                    {purchase_signature_prompts.map((item, index) => (
                        <div onClick={() => this.set_signature_in(item)} style={{'padding': '3px 0px 3px 0px'}}>
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['1078g']/* 'from account $' */.replace('$', item['sender_account']), 'details':new Date(item['time']).toLocaleString(), 'size':'l'})}
                        </div>
                    ))}
                </div>
            )
        }
    }

    get_purchase_signature_responses(){
        const signature_prompts = []
        const item = this.state.order_data
        const purchase_identifier = item['purchase_identifier']
        const received_signature_requests = this.props.app_state.received_signature_responses
        Object.keys(received_signature_requests).forEach(signature_request_id => {
            if(received_signature_requests[signature_request_id]['purchase_identifier'] == purchase_identifier){
                signature_prompts.push(received_signature_requests[signature_request_id])
            }
        });
        return signature_prompts
    }

    set_signature_in(signature_response){
        const signature = signature_response['signature']
        this.setState({received_signature: signature})
    }

    get_all_sorted_objects_mappings(object){
        var all_objects = {}
        for(var i=0; i<this.props.app_state.e5s['data'].length; i++){
            var e5 = this.props.app_state.e5s['data'][i]
            var e5_objects = object[e5]
            var all_objects_clone = structuredClone(all_objects)
            all_objects = { ...all_objects_clone, ...e5_objects}
        }

        return all_objects
    }

    when_received_signature_changed(text){
        this.setState({received_signature: text})
    }

    render_qr_code_scanner(){
        return(
            <div>
                {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['1075']/* 'Open Scanner' */, 'details':this.props.app_state.loc['1076']/* 'Scan for the signature using a built in scanner' */})}
                <div style={{height:10}}/>
                {this.render_scan_code_ui()}
            </div>
        )
    }

    render_scan_code_ui(){
        const alpha = this.props.app_state.os != 'Android' && this.props.app_state.os != 'iOS' ? 0.5 : 1.0
        const start_scan = () => {
            if(this.props.app_state.os == 'Android' || this.props.app_state.os == 'iOS'){
                this.props.start_scan('clear_purchase_page')
            }
        }
        return(
            <div style={{opacity: alpha}}>
                <div style={{'padding': '5px'}} onClick={()=>start_scan()}>
                    {this.render_detail_item('5',{'text':this.props.app_state.loc['1075']/* 'Scan' */, 'action':''})}
                </div>
            </div>
        )
    }

    start_scan(){
        this.props.start_scan('clear_purchase_page')
    }

    set_scan_data(data){
        this.setState({received_signature:data})
    }

    prompt_signature_from_target(){
        var item = this.state.order_data
        this.props.emit_new_signature_request(item, item['sender_address'], this.state.order_storefront)
    }




    set_object(item, client_type, order_storefront){
        if(item['variant_id'] != this.state.order_data['variant_id']){
            this.setState({
                selected: 0, id: makeid(8), order_data:{'variant_id':''}, order_storefront:{variants:[]}, client_type: 'order_owner', clear_purchase_title_tags_object: this.get_verify_signature_title_tags_object(), received_signature: '',
            })
        }
        this.setState({order_data: item, client_type: client_type, order_storefront: order_storefront, e5: order_storefront['e5']})

        if(client_type == 'storefront_owner'){
            this.setState({clear_purchase_title_tags_object: this.get_verify_signature_title_tags_object()})
        }else{
            this.setState({clear_purchase_title_tags_object: this.get_generate_signature_title_tag_object()})
            this.generate_signature_from_signature_data(item['signature_data'])
        }
    }

    finish_clearing_purchase_action = async () => {
        var scanned_signature = this.state.received_signature.trim()
        var item = this.state.order_data
        var client_address = item['sender_address']
        var signature_data = item['signature_data']
        
        var valid_signature = await this.props.confirm_signature(scanned_signature, signature_data, client_address)
        if(scanned_signature == ''){
            this.props.notify(this.props.app_state.loc['1077']/* 'Please paste a signature to finish here.' */, 3800)
        }
        else if(!valid_signature){
            this.props.notify(this.props.app_state.loc['1078']/* 'The signature you received is invalid.' */, 4800)
        }else{
            this.props.add_clearing_purchase_action_to_stack(this.state)
            this.setState({received_signature: ''})
            this.props.notify(this.props.app_state.loc['18']/* 'Transaction added to stack.' */, 800)
        }
    }










    /* renders the specific element in the post or detail object */
    render_detail_item(item_id, object_data){
        return(
            <div>
                <ViewGroups token_name_thumbnail_directory={this.props.app_state?.token_name_thumbnail_directory} e5s={this.props.app_state?.e5s} graph_type={this.props.app_state.graph_type} font={this.props.app_state.font} item_id={item_id} object_data={object_data} theme={this.props.theme} width={this.props.app_state.width} />
            </div>
        )

    }

    format_account_balance_figure(amount){
        if(amount == null){
            amount = 0;
        }
        if(amount < 1_000_000_000){
            return number_with_commas(amount.toString())
        }else{
            var power = amount.toLocaleString('fullwide', {useGrouping:false}).length - 9
            return number_with_commas(amount.toLocaleString('fullwide', {useGrouping:false}).substring(0, 9)) +'e'+power
        }
        
    }

    get_number_width(number){
        var last_two_digits = number.toString().slice(0, 1)+'0';
        if(number > 10){
            last_two_digits = number.toString().slice(0, 2);
        }
        return last_two_digits+'%'
    }


    calculate_bar_width(num){
        if(num == null) return '0%'
        var last_two_digits = num.toString().slice(0, 1)+'0';
        if(num > 10){
            last_two_digits = num.toString().slice(0, 2);
        }
        return last_two_digits+'%'
    }

    format_power_figure(amount){
        if(amount == null){
            amount = 0;
        }
        if(amount < 1_000_000_000){
            return 'e0'
        }
        else{
            var power = amount.toLocaleString('fullwide', {useGrouping:false}).length - 9
            return 'e'+(power+1)
        }
    }

    /* gets a formatted time diffrence from now to a given time */
    get_time_difference(time){
        var number_date = Math.round(parseInt(time));
        var now = Math.round(new Date().getTime()/1000);

        var diff = now - number_date;
        return this.get_time_diff(diff)
    }

    get_time_diff(diff){
        if(diff < 60){//less than 1 min
            var num = parseInt(diff)
            var s = num > 1 ? 's': '';
            return num+ this.props.app_state.loc['29']
        }
        else if(diff < 60*60){//less than 1 hour
            var num = Math.floor(diff/(60));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['30'] 
        }
        else if(diff < 60*60*24){//less than 24 hours
            var num = Math.floor(diff/(60*60));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['31'] + s;
        }
        else if(diff < 60*60*24*7){//less than 7 days
            var num = Math.floor(diff/(60*60*24));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['32'] + s;
        }
        else if(diff < 60*60*24*7*53){//less than 1 year
            var num = Math.floor(diff/(60*60*24*7));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['33'] + s;
        }
        else {//more than a year
            var num = Math.floor(diff/(60*60*24*7*53));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['34'] + s;
        }
    }

    format_proportion(proportion){
        return ((proportion/10**18) * 100)+'%';
    }


}




export default ClearPurchasePage;