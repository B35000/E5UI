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
import NumberPicker from './../components/number_picker';
import TextInput from './../components/text_input';

import { SwipeableList, SwipeableListItem } from '@sandstreamdev/react-swipeable-list';
import '@sandstreamdev/react-swipeable-list/dist/styles.css';
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { StaticDateTimePicker } from "@mui/x-date-pickers/StaticDateTimePicker";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const Web3 = require('web3');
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
  if (str.length > 13) {
    return str.substr(0, 6) + '...' + str.substr(str.length-6, str.length);
  }
  return str;
}

class ConfigureObligationsPage extends Component {
    
    state = {
        selected: 0, contract: null, id: makeid(8), type: this.props.app_state.loc['3093']/* 'configure-obligations' */, entered_indexing_tags:[this.props.app_state.loc['3093a']/* 'configure' */, this.props.app_state.loc['3093b']/* 'change' */,this.props.app_state.loc['3093c']/* 'obligations' */], 
        get_configure_obligations_title_tags_object:this.get_configure_obligations_title_tags_object(),

        default_job_contractor_income_obligation:0, default_enter_contract_obligation:0, default_spend_contract_obligation:0, default_proposal_bounty_obligation:0, default_storage_purchase_renewal_obligation:0, default_subscription_purchase_obligation:0, default_purchase_contract_credits_obligation:0,
        targeted_work_keyword:'', default_work_keyword_obligation:0, work_keywords:{},

        default_award_payment_obligation:0, default_direct_purchase_obligation:0, default_fulfilled_bags_obligation:0, default_audiopost_purchase_obligation:0, default_videopost_purchase_obligation:0, default_creator_group_payout_obligation:0, targeted_explore_keyword: '', default_explore_keyword_obligation:0, explore_keywords:{}, 

        default_direct_transfer_obligation:0, default_iTransfer_obligation:0, default_bill_payment_obligation:0, default_token_acquisition_obligation:0, default_token_remarket_obligation:0, default_royalty_payout_obligation:0, default_liquidity_deposit_withdraw_obligation:0, 
        /* default_trust_fee_obligation:0, */
        default_certificate_acquisition_obligation:0, default_certificate_transfer_obligation:0, default_coupon_payment_obligation:0,

        default_keyword_combination:0, deadline_datetime:'1:4',

        reserved_keyword:'', reserved_keywords:[],

        selected_e5: this.props.app_state.selected_e5, typed_contract_account:'', contract_beneficiaries:{}, progressive_obligation_proportion:0, 
        
        typed_certificate_account:'', verified_certificates:[], throttled_address:'', throttled_addresses:[], throttled_account: '', throttled_accounts:[],

        device_city: '', selected_device_cities:[], typed_contract_account2:'',contract_payment_recipients:{}, 
        
        default_upper_pay_bound:0, default_lower_pay_bound:0, default_target_upper_pay_bound:0, default_target_lower_pay_bound:0, targeted_paybound_keyword:'', paybound_keywords:{},

        default_certificate_ownership_obligation:0, targeted_certificate_keyword:'', targeted_certificate_keyword_obligation:0, certificate_keywords:{}, value_assessor_accounts:[], assessor_id:'',
    };

    get_configure_obligations_title_tags_object(){
        const obj = {
            'i':{
                active:'e', 
            },
            'e':[
                ['or','',0], ['e','e.'+this.props.app_state.loc['3093e']/* 'work-obligations' */, 'e.'+this.props.app_state.loc['3093f']/* 'explore-obligations' */, 'e.'+this.props.app_state.loc['3093hg']/* 'pay-bounds' */, 'e.'+this.props.app_state.loc['3093hw']/* 'certificate-obligations' */, this.props.app_state.loc['3093g']/* 'wallet-obligations' */, this.props.app_state.loc['3093be']/* 'reserved-keywords ®' */, this.props.app_state.loc['3093er']/* 'sub-contracts 🔗' */, this.props.app_state.loc['3093hf']/* 'payment-recipients 🤲' */, this.props.app_state.loc['3093gf']/* 'throttled-accounts ☣️' */], [0]
            ],
        };

        obj[this.props.app_state.loc['3093e']/* 'work-obligations' */] = [
            ['xor','',0], [this.props.app_state.loc['3093e']/* 'work-obligations' */,this.props.app_state.loc['3093k']/* 'default-settings ℹ️' */, this.props.app_state.loc['3093l']/* 'keyword-targets 🎯' */], [1]
        ]

        obj[this.props.app_state.loc['3093f']/* 'explore-obligations' */] = [
            ['xor','',0], [this.props.app_state.loc['3093f']/* 'explore-obligations' */,this.props.app_state.loc['3093k']/* 'default-settings ℹ️' */, this.props.app_state.loc['3093l']/* 'keyword-targets 🎯' */], [1]
        ]

        obj[this.props.app_state.loc['3093hg']/* 'pay-bounds' */] = [
            ['xor','',0], [this.props.app_state.loc['3093hg']/* 'pay-bounds' */, this.props.app_state.loc['3093k']/* 'default-settings ℹ️' */, this.props.app_state.loc['3093l']/* 'keyword-targets 🎯' */], [1]
        ]

        obj[this.props.app_state.loc['3093hw']/* 'certificate-obligations' */] = [
            ['xor','',0], [this.props.app_state.loc['3093hw']/* 'certificate-obligations' */, this.props.app_state.loc['3093k']/* 'default-settings ℹ️' */, this.props.app_state.loc['3093l']/* 'keyword-targets 🎯' */, this.props.app_state.loc['3093hx']/* 'value-assessors 🕵' */], [1]
        ]

        return obj
    }


    set_data(object){
        this.setState({contract: object, e5: object['e5']})
        if(object['obligation_configurations'] != null){
            const items = [].concat(this.sortByAttributeDescending(object['obligation_configurations'], 'time'))
            if(items.length > 0){
                const default_setting = items[0]
                setTimeout(() => {
                    this.when_obligation_configuration_item_clicked(default_setting, true)
                }, (1000));
            }
        }
    }






    render(){
        return(
            <div style={{'padding':'10px 10px 0px 10px'}}>
                {/* <div className="row">
                    <div className="col-11" style={{'padding': '0px 0px 0px 10px'}}>
                        <Tags font={this.props.app_state.font} app_state={this.props.app_state} page_tags_object={this.state.get_configure_obligations_title_tags_object} tag_size={'l'} when_tags_updated={this.when_get_configure_obligations_title_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    </div>
                    <div className="col-1" style={{'padding': '0px 0px 0px 0px'}}>
                        <div className="text-end" style={{'padding': '0px 10px 0px 0px'}} >
                            <div className="text-end" onClick={()=>this.finish()}>
                                {this.render_detail_item('17', {'src':this.props.theme['close'], 'style': { height:36, width:'auto' }})}
                            </div>
                        </div>
                    </div>
                </div>

                {this.render_everything()} */}



                <div style={{'display': 'flex','flex-direction': 'row','margin':'0px 0px 0px 0px', width: this.props.app_state.width-20}}>
                    <div style={{'padding': '0px 0px 0px 0px', width:this.props.app_state.width-(50+(this.props.app_state.rounded_edges == this.props.app_state.loc['1593li']/* sharp */ ? 0 : 5))}}>
                        <Tags font={this.props.app_state.font} app_state={this.props.app_state} page_tags_object={this.state.get_configure_obligations_title_tags_object} tag_size={'l'} when_tags_updated={this.when_get_configure_obligations_title_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    </div>
                    <div style={{'padding': '0px 0px 0px 0px', width:30}}>
                        <div className="text-end" onClick={()=>this.finish()}>
                            {this.render_detail_item('17', {'src':this.props.theme['close'], 'style': { height:36, width:'auto' }})}
                        </div>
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

    when_get_configure_obligations_title_tags_object_updated(tag_obj){
        this.setState({get_configure_obligations_title_tags_object: tag_obj})
    }

    render_everything(){
        if(this.state.contract == null) return;
        
        const active = this.state.get_configure_obligations_title_tags_object['i'].active
        const selected_item = this.get_selected_item(this.state.get_configure_obligations_title_tags_object, active)

        if(selected_item == 'e' && active == 'e'){
            return(
                <div>
                    {this.render_default_general_info()}
                </div>
            )
        }
        else if(active == this.props.app_state.loc['3093e']/* 'work-obligations 💼' */){
            if(selected_item == this.props.app_state.loc['3093k']/* 'default-settings ℹ️' */){
                return(
                    <div>
                        {this.render_work_default_settings_obligations_ui()}
                    </div>
                )
            }
            else if(selected_item == this.props.app_state.loc['3093l']/* 'keyword-targets 🎯' */){
                return(
                    <div>
                        {this.render_work_keyword_target_settings_obligations_ui()}
                    </div>
                )
            }
        }
        else if(active == this.props.app_state.loc['3093f']/* 'explore-obligations 🧭' */){
            if(selected_item == this.props.app_state.loc['3093k']/* 'default-settings ℹ️' */){
                return(
                    <div>
                        {this.render_explore_default_settings_obligations_ui()}
                    </div>
                )
            }
            else if(selected_item == this.props.app_state.loc['3093l']/* 'keyword-targets 🎯' */){
                return(
                    <div>
                        {this.render_explore_keyword_target_settings_obligations_ui()}
                    </div>
                )
            }
        }
        else if(active == this.props.app_state.loc['3093hg']/* 'pay-bounds' */){
            if(selected_item == this.props.app_state.loc['3093k']/* 'default-settings ℹ️' */){
                return this.render_paybound_default_settings_obligations_ui()
            }
            else if(selected_item == this.props.app_state.loc['3093l']/* 'keyword-targets 🎯' */){
                return this.render_paybound_keyword_target_settings_obligations_ui()
            }
        }
        else if(active == this.props.app_state.loc['3093hw']/* 'certificate-obligations' */){
            if(selected_item == this.props.app_state.loc['3093k']/* 'default-settings ℹ️' */){
                return this.render_certificate_obligations_default_settings_ui()
            }
            else if(selected_item == this.props.app_state.loc['3093l']/* 'keyword-targets 🎯' */){
                return this.render_certificate_obligations_keyword_target_settings_ui()
            }
            else if(selected_item == this.props.app_state.loc['3093hx']/* 'value-assessors 🕵' */){
                return this.render_certificate_obligation_default_value_assessors_ui()
            }
        }
        else if(active == 'e' && selected_item == this.props.app_state.loc['3093g']/* 'wallet-obligations 👛' */){
            return(
                <div>
                    {this.render_wallet_default_settings_obligations_ui()}
                </div>
            )
        }
        else if(active == 'e' && selected_item == this.props.app_state.loc['3093be']/* 'reserved-keywords ®' */){
            return(
                <div>
                    {this.render_reserved_keywords_ui()}
                </div>
            )
        }
        else if(active == 'e' && selected_item == this.props.app_state.loc['3093er']/* 'sub-contracts 🔗' */){
            return(
                <div>
                    {this.render_contract_beneficiaries_ui()}
                </div>
            )
        }
        else if(active == 'e' && selected_item == this.props.app_state.loc['3093gf']/* 'throttled-accounts ☣️' */){
            return this.render_throttled_accounts_ui()
        }
        else if(active == 'e' && selected_item == this.props.app_state.loc['3093hf']/* 'payment-recipients 🤲' */){
            return this.render_recipient_accounts_ui()
        }
    }









    render_default_general_info(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_default_general_data()}
                    {this.render_detail_item('0')}
                    {this.render_set_values()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_default_general_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_values()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_default_general_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_values()}
                    </div>
                </div>
            )
        }
    }

    render_default_general_data(){
        const date_object = this.get_deadline_date_object(this.state.deadline_datetime)
        const locale = navigator.language || navigator.userLanguage || 'en-US'
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093gr']/* 'Configure Obligations Information.' */, 'details': this.props.app_state.loc['3093gs']/* 'Configure the obligation details for this public contract for its subscribers.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>
                {this.render_contract(this.state.contract)}
                
                <div style={{ height:15 }}/>
                {this.render_restore_from_previous_data()}

                {this.render_detail_item('0')}
                
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093du']/* 'Keyword Combinations.' */, 'details': this.props.app_state.loc['3093dv']/* 'Multiple targeted obligation keywords might be found in a given object. Set the maximum number that can be combined in such an instance.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':number_with_commas(this.state.default_keyword_combination), 'details':this.props.app_state.loc['3093dx']/* 'Keyword Combinations.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={999} when_number_picker_value_changed={this.when_default_keyword_combination.bind(this)} theme={this.props.theme} power_limit={63} pick_with_text_area={true} text_area_hint={'3'}/>

                {this.render_detail_item('0')}

                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093dy']/* 'Obligation Fulfilment Deadline.' */, 'details': this.props.app_state.loc['3093dz']/* 'The date after which obligation fulfilments will be rendered invalid in a given year.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':''+(date_object.toLocaleDateString(locale, { month: 'long', day: 'numeric' })), 'details':this.props.app_state.loc['3093eg']/* 'Deadline Date.' */, 'size':'l'})}
                <div style={{ height:10 }}/>

                <ThemeProvider theme={createTheme({ palette: { mode: this.props.theme['calendar_color'], primary: { main: this.props.theme['primary_text_color'] }  } })}>
                    <CssBaseline />
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <StaticDateTimePicker 
                            orientation="portrait" 
                            onChange={(newValue) => this.when_new_date_value_set(newValue)}
                            views={['month', 'day']} // This restricts to month and day selection
                        />
                    </LocalizationProvider>
                </ThemeProvider>

                {this.render_detail_item('0')}

                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093fg']/* 'Set Recommended Proportions.' */, 'details': this.props.app_state.loc['3093fh']/* 'Set the recommended 1.35% value for all default obligation items.' */, 'size': 'l' })}
                <div style={{ height: 10 }} />
                <div onClick={() => this.set_default_proportion()}>
                    {this.render_detail_item('5', { 'text': this.props.app_state.loc['3093fi']/* 'Set Default' */, 'action': '' })}
                </div>

                {this.render_detail_item('0')}

                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093fv']/* 'Progressive Obligations.' */, 'details': this.props.app_state.loc['3093fw']/* 'The proportion used to progressively increase the required obligation if a given amount exceeds SPENDs mint limit..' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.progressive_obligation_proportion), 'details':this.props.app_state.loc['3093fx']/* 'Progressive Obligation Proportion.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_progressive_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
            </div>
        )
    }

    set_default_proportion(){
        const default_proportion = bigInt('135e14')
        this.setState({
            default_job_contractor_income_obligation:default_proportion, default_enter_contract_obligation:default_proportion, default_spend_contract_obligation:default_proportion, default_proposal_bounty_obligation:default_proportion, default_storage_purchase_renewal_obligation:default_proportion, default_subscription_purchase_obligation:default_proportion, default_purchase_contract_credits_obligation:default_proportion,

            default_award_payment_obligation:default_proportion, default_direct_purchase_obligation:default_proportion, default_fulfilled_bags_obligation:default_proportion, default_audiopost_purchase_obligation:default_proportion, default_videopost_purchase_obligation:default_proportion, default_creator_group_payout_obligation:default_proportion, 

            default_direct_transfer_obligation:default_proportion, default_iTransfer_obligation:default_proportion, default_bill_payment_obligation:default_proportion, default_token_acquisition_obligation:default_proportion, default_coupon_payment_obligation:default_proportion,default_certificate_transfer_obligation:default_proportion, default_certificate_acquisition_obligation:default_proportion, default_token_remarket_obligation:default_proportion, default_royalty_payout_obligation:default_proportion, default_liquidity_deposit_withdraw_obligation:default_proportion,

            default_certificate_ownership_obligation:default_proportion,
        })
    }

    get_deadline_date_object(deadline_datetime){
        const day = deadline_datetime.split(':')[0]
        const month = deadline_datetime.split(':')[1]
        const year = new Date().getFullYear()
        
        return new Date(`${year}-${month<10 ? '0'+month : month}-${day<10 ? '0'+day : day}`)  
    }

    when_new_date_value_set(value){
        const selectedDate = value instanceof Date ? value : new Date(value);
        const day = selectedDate.getDate()
        const month = selectedDate.getMonth() + 1;
        const deadline_datetime = day+':'+month
        this.setState({deadline_datetime: deadline_datetime})
    }

    when_default_keyword_combination(number){
        this.setState({default_keyword_combination: number})
    }

    render_contract(object){
        const item = this.format_contract_item(object)
        var background_color = this.props.theme['card_background_color']
        var card_shadow_color = this.props.theme['card_shadow_color']

        return(
                <div style={{height:'auto', width:'100%', 'background-color': background_color, 'border-radius': '15px','padding':'5px 5px 0px 0px', 'box-shadow': '0px 0px 1px 2px '+card_shadow_color}}>
                    <div style={{'padding': '0px 0px 0px 5px'}}>
                        {this.render_detail_item('1', item['tags'])}
                        <div style={{height: 10}}/>
                        <div style={{'padding': '0px 0px 0px 0px'}}>
                            {this.render_detail_item('3', item['id'])}
                        </div>
                        <div style={{'padding': '20px 0px 0px 0px'}}>
                            {this.render_detail_item('2', item['age'])}
                        </div>
                    </div>         
                </div>
            )
    }

    format_contract_item(object){
        var main_contract_tags = ['Contract', 'main', object['e5'] ]
        var tags = object['ipfs'] == null ? (object['id'] == 2 ? main_contract_tags : ['Contract']) : [object['e5']].concat(object['ipfs'].entered_indexing_tags)
        var title = object['ipfs'] == null ? 'Contract ID' : object['ipfs'].entered_title_text
        var age = object['event'] == null ? 0 : object['event'].returnValues.p5
        var time = object['event'] == null ? 0 : object['event'].returnValues.p4
        var object_id = number_with_commas(object['id'])
        var id_text = '• '+object_id
        var sender = ' • '+this.get_senders_name_or_you(object['event'].returnValues.p3, object['e5'])
        if(object['id'] == 2){
            id_text = '• '+'Main Contract'
            sender = ''
        } 
        var number = number_with_commas(age)
        var barwidth = this.get_number_width(age)
        var relativepower = this.get_time_difference(time)
        
        return {
            'tags':{'active_tags':tags, 'index_option':'indexed', 'selected_tags':this.props.app_state.job_section_tags, 'when_tapped':'select_deselect_tag'},
            'id':{'title':id_text+sender, 'details':title, 'size':'l', 'title_image':this.props.app_state.e5s[object['e5']].e5_img, 'border_radius':'0%'},
            'age':{ 'style':'s', 'title':'', 'subtitle':'', 'barwidth':barwidth, 'number':`${number}`, 'barcolor':'', 'relativepower':relativepower, }
        }
    }

    get_senders_name_or_you(sender, e5){
        if(sender == this.props.app_state.user_account_id[e5]){
            return this.props.app_state.loc['1694']/* You. */
        }
        var bucket = this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)
        var alias = (bucket[sender] == null ? sender : bucket[sender])
            return alias
    }

    when_progressive_obligation_proportion(number){
        this.setState({progressive_obligation_proportion: number})
    }



    render_set_values(){
        const work_keyword_count = Object.keys(this.state.work_keywords).length
        const explore_keyword_count = Object.keys(this.state.explore_keywords).length
        const paybound_keywords = Object.keys(this.state.paybound_keywords).length
        return(
            <div>
                <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }}>
                    {this.render_detail_item('2', {'style':'l', 'title':this.props.app_state.loc['3093ea']/* 'Targeted Work Keywords' */, 'subtitle':this.format_power_figure(work_keyword_count), 'barwidth':this.get_number_width(work_keyword_count), 'number':`${this.format_account_balance_figure(work_keyword_count)}`, 'barcolor':'', 'relativepower':this.props.app_state.loc['3093ec']/* words */, })}
                </div>
                <div style={{height:10}}/>


                <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }}>
                    {this.render_detail_item('2', {'style':'l', 'title':this.props.app_state.loc['3093eb']/* 'Targeted Explore Keywords' */, 'subtitle':this.format_power_figure(explore_keyword_count), 'barwidth':this.get_number_width(explore_keyword_count), 'number':`${this.format_account_balance_figure(explore_keyword_count)}`, 'barcolor':'', 'relativepower':this.props.app_state.loc['3093ec']/* words */, })}
                </div>
                <div style={{height:10}}/>


                <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }}>
                    {this.render_detail_item('2', {'style':'l', 'title':this.props.app_state.loc['3093hu']/* 'Targeted Paybound Keywords' */, 'subtitle':this.format_power_figure(paybound_keywords), 'barwidth':this.get_number_width(paybound_keywords), 'number':`${this.format_account_balance_figure(paybound_keywords)}`, 'barcolor':'', 'relativepower':this.props.app_state.loc['3093ec']/* words */, })}
                </div>
                <div style={{height:10}}/>


                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_job_contractor_income_obligation), 'details':this.props.app_state.loc['3093p']/* 'Default Job Contractor Income Obligation' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_enter_contract_obligation), 'details':this.props.app_state.loc['3093s']/* 'Enter Contract Obligation' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_purchase_contract_credits_obligation), 'details':this.props.app_state.loc['3093fe']/* 'Purchase Contract Credits Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_spend_contract_obligation), 'details':this.props.app_state.loc['3093v']/* 'Spend Contract Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_proposal_bounty_obligation), 'details':this.props.app_state.loc['3093y']/* 'Proposal Bounty Obligation' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_storage_purchase_renewal_obligation), 'details':this.props.app_state.loc['3093bb']/* 'Storage Purchase and Renewal Obligation' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_subscription_purchase_obligation), 'details':this.props.app_state.loc['3093bf']/* 'Subscription Purchase Obligation' */, 'size':'l'})}

                {this.render_detail_item('0')}

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_award_payment_obligation), 'details':this.props.app_state.loc['3093cb']/* 'Default Award Payment Obligation' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_direct_purchase_obligation), 'details':this.props.app_state.loc['3093ce']/* 'Direct Purchase Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_fulfilled_bags_obligation), 'details':this.props.app_state.loc['3093ch']/* 'Fulfilled Bags Obligation' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_audiopost_purchase_obligation), 'details':this.props.app_state.loc['3093ck']/* 'Audiopost Purchase Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_videopost_purchase_obligation), 'details':this.props.app_state.loc['3093cn']/* 'Videopost Purchase Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_creator_group_payout_obligation), 'details':this.props.app_state.loc['3093cq']/* 'Creator Group Payout Obligation.' */, 'size':'l'})}

                {this.render_detail_item('0')}

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_direct_transfer_obligation), 'details':this.props.app_state.loc['3093cz']/* 'Direct Transfer Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_iTransfer_obligation), 'details':this.props.app_state.loc['3093dc']/* 'iTransfer Obligation' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_bill_payment_obligation), 'details':this.props.app_state.loc['3093df']/* 'Bill Fulfilment Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_token_acquisition_obligation), 'details':this.props.app_state.loc['3093di']/* 'Token Acquisition Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_token_remarket_obligation), 'details':this.props.app_state.loc['3093ed']/* 'Token Remarket Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_royalty_payout_obligation), 'details':this.props.app_state.loc['3093dn']/* 'Royalty Payout Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_liquidity_deposit_withdraw_obligation), 'details':this.props.app_state.loc['3093dq']/* 'Liquidity Deposit Withdraw Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {/* {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_trust_fee_obligation), 'details':this.props.app_state.loc['3093dt'] 'Trust Fee Obligation.', 'size':'l'})}
                <div style={{height:10}}/> */}

                
                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_certificate_acquisition_obligation), 'details':this.props.app_state.loc['3093fj']/* 'Certificate Acquisition Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_certificate_transfer_obligation), 'details':this.props.app_state.loc['3093fk']/* 'Certificate Transfer Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_coupon_payment_obligation), 'details':this.props.app_state.loc['3093fl']/* 'Coupon Payment Obligation.' */, 'size':'l'})}
                <div style={{height:10}}/>
                
            </div>
        )
    }

    render_restore_from_previous_data(){
        const contract = this.state.contract

        const items = [].concat((contract['obligation_configurations'] == null ? [] : this.sortByAttributeDescending(contract['obligation_configurations'], 'time')))
        const items2 = [0, 1]
        return(
            <div>
                
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093eh']/* 'Restore Previous Setting' */, 'details': this.props.app_state.loc['3093ei']/* 'You may optionally restore a previous configuration from your history.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                <div style={{'margin':'3px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                    <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                        {items.map((item, index) => (
                            <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                                {this.render_obligation_configuration_item(item)}
                            </li>
                        ))}
                        {items.length == 0 && items2.map(() => (
                            <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                                {this.render_empty_horizontal_list_item()}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        )
    }

    render_empty_horizontal_list_item(){
        var background_color = this.props.theme['view_group_card_item_background']
        return(
            <div>
                <div style={{height:57, width:85, 'background-color': background_color, 'border-radius': '8px','padding':'10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                    <div style={{'margin':'0px 0px 0px 0px'}}>
                        <img src={this.props.app_state.theme['letter']} style={{height:20 ,width:'auto'}} />
                    </div>
                </div>
            </div>
        )
    }

    render_obligation_configuration_item(item){
        const time = item['time']
        const details = (new Date(time*1000).toLocaleString())
        const title = this.props.app_state.loc['2214bp']/* 'As of $' */.replace('$', this.get_time_diff((Date.now()/1000) - (parseInt(time))))
        return(
            <div onClick={() => this.when_obligation_configuration_item_clicked(item)}>
                {this.render_detail_item('3', {'title':title, 'details':''+details, 'size':'l'})}
            </div>
        )
    }

    when_obligation_configuration_item_clicked(item, silently=false){
        const contract = this.state.contract;
        const new_state = {}
        Object.assign(new_state, item['ipfs'])
        new_state.contract = contract;
        new_state.get_configure_obligations_title_tags_object = this.get_configure_obligations_title_tags_object();
        this.setState(new_state)
        if(silently == false) this.props.notify(this.props.app_state.loc['3093ej']/* 'Configuration set from history item.' */, 6000)
    }





    render_work_default_settings_obligations_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_work_obligations_data()}
                    {this.render_detail_item('0')}
                    {this.render_work_obligations_data2()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_work_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_work_obligations_data2()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_work_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_work_obligations_data2()}
                    </div>
                </div>
            )
        }
    }

    render_work_obligations_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093i']/* 'Default Work Obligation Settings.' */, 'details': this.props.app_state.loc['3093j']/* 'Configure all your obligations targeted at the work section of e.' */, 'size': 'l' })}
                {this.render_detail_item('0')}

                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093m']/* 'Default Job and Contractor Payments' */, 'details': this.props.app_state.loc['3093n']/* 'Set a default proportion for payments made to contractors for work done.' */, 'size': 'l' })}

                {this.render_detail_item('10', {'text':this.props.app_state.loc['3093o']/* 'This is the default figure used when no keyword target applies to a given job.' */, 'textsize':'10px', 'font':this.props.app_state.font})}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_job_contractor_income_obligation), 'details':this.props.app_state.loc['3093p']/* 'Default Job Contractor Income Obligation' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_job_contractor_income_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}



                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093q']/* 'Enter Contract.' */, 'details': this.props.app_state.loc['3093r']/* 'The default obligataion for all actions involving entering contracts.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_enter_contract_obligation), 'details':this.props.app_state.loc['3093s']/* 'Enter Contract Obligation' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_enter_contract_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}



                
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093fc']/* 'Purchase Contract Credits.' */, 'details': this.props.app_state.loc['3093fd']/* 'The default obligation for all actions involving purchase of contract credits.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_purchase_contract_credits_obligation), 'details':this.props.app_state.loc['3093fe']/* 'Purchase Contract Credits Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_purchase_contract_credits_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}



                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093t']/* 'Spend Contract.' */, 'details': this.props.app_state.loc['3093u']/* 'The default obligation for all actions involving spending contracts.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_spend_contract_obligation), 'details':this.props.app_state.loc['3093v']/* 'Spend Contract Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_spend_contract_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                
            </div>
        )
    }

    render_work_obligations_data2(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093w']/* 'Proposal Bounties.' */, 'details': this.props.app_state.loc['3093x']/* ''The default obligation for issuing bounty for proposals sent to contracts.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_proposal_bounty_obligation), 'details':this.props.app_state.loc['3093y']/* 'Proposal Bounty Obligation' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_proposal_bounty_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}



                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093z']/* 'Indexer Storage Purchases and Renewals' */, 'details': this.props.app_state.loc['3093ba']/* 'The default obligation for purchasing and renewing storage on indexers.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_storage_purchase_renewal_obligation), 'details':this.props.app_state.loc['3093bb']/* 'Storage Purchase and Renewal Obligation' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_storage_purchase_renewal_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}




                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bc']/* 'Subscription Purchase' */, 'details': this.props.app_state.loc['3093bd']/* 'The default obligation for purchasing subscriptions.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_subscription_purchase_obligation), 'details':this.props.app_state.loc['3093bf']/* 'Subscription Purchase Obligation' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_subscription_purchase_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
            </div>
        )
    }

    when_default_job_contractor_income_obligation_proportion(number){
        this.setState({default_job_contractor_income_obligation: number})
    }

    when_default_enter_contract_obligation_proportion(number){
        this.setState({default_enter_contract_obligation: number})
    }

    when_default_spend_contract_obligation_proportion(number){
        this.setState({default_spend_contract_obligation: number})
    }

    when_default_proposal_bounty_obligation_proportion(number){
        this.setState({default_proposal_bounty_obligation: number})
    }

    when_default_storage_purchase_renewal_obligation_proportion(number){
        this.setState({default_storage_purchase_renewal_obligation: number})
    }

    when_default_subscription_purchase_obligation_proportion(number){
        this.setState({default_subscription_purchase_obligation: number})
    }

    when_default_purchase_contract_credits_obligation_proportion(number){
        this.setState({default_purchase_contract_credits_obligation: number})
    }








    render_work_keyword_target_settings_obligations_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_work_keyword_target_obligations_data()}
                    {this.render_detail_item('0')}
                    {this.render_set_work_keywords()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_work_keyword_target_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_work_keywords()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_work_keyword_target_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_work_keywords()}
                    </div>
                </div>
            )
        }
    }

    render_work_keyword_target_obligations_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bg']/* 'Keyword Target Obligation Settings.' */, 'details': this.props.app_state.loc['3093bh']/* 'Configure the keywords you wish to target in the work section.' */, 'size': 'l' })}

                {this.render_detail_item('10', {'text':this.props.app_state.loc['3093bi']/* 'These keyword targets will be applied in the job and contractor sections exclusively.' */, 'textsize':'10px', 'font':this.props.app_state.font})}
                {this.render_detail_item('0')}


                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bj']/* 'New Targeted Keyword' */, 'details': this.props.app_state.loc['3093bk']/* 'Type a keyword you wish to target with a specified obligation.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                <TextInput font={this.props.app_state.font} height={30} placeholder={this.props.app_state.loc['3093bl']/* 'Keyword...' */} when_text_input_field_changed={this.when_targeted_work_keyword_input_field_changed.bind(this)} text={this.state.targeted_work_keyword} theme={this.props.theme}/>

                {this.render_detail_item('0')}

                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bm']/* 'The Keyword\'s Obligation.' */, 'details': this.props.app_state.loc['3093bn']/* 'Set the obligation for the specified keyword.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_work_keyword_obligation), 'details':this.props.app_state.loc['3093y']/* 'Proposal Bounty Obligation' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_work_keyword_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>

                <div style={{ height: 10 }} />
                <div onClick={() => this.add_work_keyword_obligation()}>
                    {this.render_detail_item('5', { 'text': this.props.app_state.loc['3093bo']/* 'Add Keyword' */, 'action': '' })}
                </div>
            </div>
        )
    }

    when_targeted_work_keyword_input_field_changed(text){
        this.setState({targeted_work_keyword: text})
    }

    when_default_work_keyword_obligation_proportion(number){
        this.setState({default_work_keyword_obligation: number})
    }

    add_work_keyword_obligation(){
        const keyword = this.state.targeted_work_keyword.trim().toLowerCase()
        const proportion = this.state.default_work_keyword_obligation

        if(keyword == ''){
            this.props.notify(this.props.app_state.loc['128']/* 'type something!' */, 1400)
        }
        // else if(this.hasWhiteSpace(keyword)){
        //     this.props.notify(this.props.app_state.loc['129']/* 'enter one word!' */, 1400)
        // }
        // else if(keyword.length > this.props.app_state.tag_size){
        //     this.props.notify(this.props.app_state.loc['3093bp']/* 'That word is too long.' */, 2400)
        // }
        else if(/[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(keyword)){
            this.props.notify(this.props.app_state.loc['162m'], 4400)/* You cant use special characters. */
        }
        else if(proportion > bigInt('51e16')){
            this.props.notify(this.props.app_state.loc['3093br'], 6400)/* 'You cant set a target higher than 51%' */
        }
        else if(proportion == 0){
            this.props.notify(this.props.app_state.loc['3093bs'], 6400)/* 'You cant set a target of 0%' */
        }
        else{
            const clone = structuredClone(this.state.work_keywords)
            clone[keyword] = {'proportion': proportion}
            this.setState({work_keywords: clone, targeted_work_keyword: ''})
        }
    }

    hasWhiteSpace(s) {
        return s.indexOf(' ') >= 0;
    }

    render_set_work_keywords(){
        const items = [].concat(Object.keys(this.state.work_keywords))

        if(items.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bu']/* 'Added Keywords' */, 'details': this.props.app_state.loc['3093bv']/* 'When you add an obligation, it will show here.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_empty_views(3)}
                </div>
            )
        }

        return(
            <div style={{}}>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bu']/* 'Added Keywords' */, 'details': this.props.app_state.loc['3093bw']/* 'All the keywords targeted for work obligations.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>
                <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                    <SwipeableList>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    <SwipeableListItem
                                        swipeLeft={{
                                        content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['3093bt']/* Edit */}</p>,
                                        action: () =>this.when_work_keyword_target_clicked(item)
                                        }}>
                                        <div style={{width:'100%', /* 'background-color':this.props.theme['send_receive_ether_background_color'] */}}>
                                            {this.render_target_item(item)}
                                        </div>
                                    </SwipeableListItem>
                                </div>
                            </li> 
                        ))}
                    </SwipeableList>
                    
                </ul>
            </div>
        )
    }

    render_target_item(item){
        const object = this.state.work_keywords[item]
        const proportion = object['proportion']
        return(
            <div>
                {this.render_detail_item('3', {'title':this.format_proportion(proportion), 'details':item, 'size':'l'})}
            </div>
        )
    }

    when_work_keyword_target_clicked(item){
        const clone = structuredClone(this.state.work_keywords)
        const object = clone[item]
        const proportion = object['proportion']
        this.setState({targeted_work_keyword: item, default_work_keyword_obligation: proportion})
        delete clone[item];
        this.setState({work_keywords: clone})
    }








    render_explore_default_settings_obligations_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_explore_obligations_data()}
                    {this.render_detail_item('0')}
                    {this.render_explore_obligations_data2()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_explore_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_explore_obligations_data2()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_explore_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_explore_obligations_data2()}
                    </div>
                </div>
            )
        }
    }

    render_explore_obligations_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bx']/* 'Default Explore Obligation Settings.' */, 'details': this.props.app_state.loc['3093by']/* 'Configure all your obligations targeted at the explore section of e.' */, 'size': 'l' })}
                {this.render_detail_item('0')}


                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bz']/* 'Award Payments.' */, 'details': this.props.app_state.loc['3093ca']/* 'Set the default proportion for awards issued in posts and comments.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_award_payment_obligation), 'details':this.props.app_state.loc['3093cb']/* 'Default Award Payment Obligation' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_award_payment_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}




                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093cc']/* 'Direct Purchase' */, 'details': this.props.app_state.loc['3093cd']/* 'Set the default proportion used in direct purchases.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_direct_purchase_obligation), 'details':this.props.app_state.loc['3093ce']/* 'Direct Purchase Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_direct_purchase_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}



                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093cf']/* 'Fulfilled Bag Payment.' */, 'details': this.props.app_state.loc['3093cg']/* 'Set the default proportion used in payments made after bags are fulfilled.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_fulfilled_bags_obligation), 'details':this.props.app_state.loc['3093ch']/* 'Fulfilled Bags Obligation' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_fulfilled_bags_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
            </div>
        )
    }

    render_explore_obligations_data2(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093ci']/* 'Audiopost Purchase.' */, 'details': this.props.app_state.loc['3093cj']/* 'Set the default proportion used in purchases for audio media.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_audiopost_purchase_obligation), 'details':this.props.app_state.loc['3093ck']/* 'Audiopost Purchase Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_audiopost_purchase_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}




                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093cl']/* 'Videopost Purchase.' */, 'details': this.props.app_state.loc['3093cm']/* 'Set the default proportion used in purchases for video media.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_videopost_purchase_obligation), 'details':this.props.app_state.loc['3093cn']/* 'Videopost Purchase Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_videopost_purchase_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}



                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093co']/* 'Creator Group Payout.' */, 'details': this.props.app_state.loc['3093cp']/* 'Set the default proportion used in creator group payouts.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_creator_group_payout_obligation), 'details':this.props.app_state.loc['3093cq']/* 'Creator Group Payout Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_creator_group_payout_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
            </div>
        )
    }

    when_default_award_payment_obligation_proportion(number){
        this.setState({default_award_payment_obligation: number})
    }

    when_default_direct_purchase_obligation_proportion(number){
        this.setState({default_direct_purchase_obligation: number})
    }

    when_default_fulfilled_bags_obligation_proportion(number){
        this.setState({default_fulfilled_bags_obligation: number})
    }

    when_default_audiopost_purchase_obligation_proportion(number){
        this.setState({default_audiopost_purchase_obligation: number})
    }

    when_default_videopost_purchase_obligation_proportion(number){
        this.setState({default_videopost_purchase_obligation: number})
    }

    when_default_creator_group_payout_obligation_proportion(number){
        this.setState({default_creator_group_payout_obligation: number})
    }









    render_explore_keyword_target_settings_obligations_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_explore_keyword_target_obligations_data()}
                    {this.render_detail_item('0')}
                    {this.render_set_explore_keywords()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_explore_keyword_target_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_explore_keywords()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_explore_keyword_target_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_explore_keywords()}
                    </div>
                </div>
            )
        }
    }

    render_explore_keyword_target_obligations_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bg']/* 'Keyword Target Obligation Settings.' */, 'details': this.props.app_state.loc['3093cr']/* 'Configure the keywords you wish to target in the explore section.' */, 'size': 'l' })}

                {this.render_detail_item('10', {'text':this.props.app_state.loc['3093cs']/* 'These keyword targets will be applied in the storefront and bag sections exclusively.' */, 'textsize':'10px', 'font':this.props.app_state.font})}
                {this.render_detail_item('0')}


                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bj']/* 'New Targeted Keyword' */, 'details': this.props.app_state.loc['3093bk']/* 'Type a keyword you wish to target with a specified obligation.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                <TextInput font={this.props.app_state.font} height={30} placeholder={this.props.app_state.loc['3093bl']/* 'Keyword...' */} when_text_input_field_changed={this.when_targeted_explore_keyword_input_field_changed.bind(this)} text={this.state.targeted_explore_keyword} theme={this.props.theme}/>

                {this.render_detail_item('0')}

                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bm']/* 'The Keyword\'s Obligation.' */, 'details': this.props.app_state.loc['3093bn']/* 'Set the obligation for the specified keyword.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_explore_keyword_obligation), 'details':this.props.app_state.loc['3093bm']/* 'The Keyword\'s Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_explore_keyword_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>

                <div style={{ height: 10 }} />
                <div onClick={() => this.add_explore_keyword_obligation()}>
                    {this.render_detail_item('5', { 'text': this.props.app_state.loc['3093bo']/* 'Add Keyword' */, 'action': '' })}
                </div>
            </div>
        )
    }

    when_targeted_explore_keyword_input_field_changed(text){
        this.setState({targeted_explore_keyword: text})
    }

    when_default_explore_keyword_obligation_proportion(number){
        this.setState({default_explore_keyword_obligation: number})
    }

    add_explore_keyword_obligation(){
        const keyword = this.state.targeted_explore_keyword.trim().toLowerCase()
        const proportion = this.state.default_explore_keyword_obligation

        if(keyword == ''){
            this.props.notify(this.props.app_state.loc['128']/* 'type something!' */, 1400)
        }
        // else if(this.hasWhiteSpace(keyword)){
        //     this.props.notify(this.props.app_state.loc['129']/* 'enter one word!' */, 1400)
        // }
        // else if(keyword.length > this.props.app_state.tag_size){
        //     this.props.notify(this.props.app_state.loc['3093bp']/* 'That word is too long.' */, 2400)
        // }
        else if(/[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(keyword)){
            this.props.notify(this.props.app_state.loc['162m'], 4400)/* You cant use special characters. */
        }
        else if(proportion > bigInt('51e16')){
            this.props.notify(this.props.app_state.loc['3093br'], 6400)/* 'You cant set a target higher than 51%' */
        }
        else if(proportion == 0){
            this.props.notify(this.props.app_state.loc['3093bs'], 6400)/* 'You cant set a target of 0%' */
        }
        else{
            const clone = structuredClone(this.state.explore_keywords)
            clone[keyword] = {'proportion': proportion}
            this.setState({explore_keywords: clone, targeted_explore_keyword: ''})
        }
    }

    render_set_explore_keywords(){
        const items = [].concat(Object.keys(this.state.explore_keywords))

        if(items.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bu']/* 'Added Keywords' */, 'details': this.props.app_state.loc['3093bv']/* 'When you add an obligation, it will show here.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_empty_views(3)}
                </div>
            )
        }

        return(
            <div style={{}}>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bu']/* 'Added Keywords' */, 'details': this.props.app_state.loc['3093ct']/* 'All the keywords targeted for explore obligations.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>
                <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                    <SwipeableList>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    <SwipeableListItem
                                        swipeLeft={{
                                        content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['3093bt']/* Edit */}</p>,
                                        action: () =>this.when_explore_keyword_target_clicked(item)
                                        }}>
                                        <div style={{width:'100%', /* 'background-color':this.props.theme['send_receive_ether_background_color'] */}}>
                                            {this.render_target_item2(item)}
                                        </div>
                                    </SwipeableListItem>
                                </div>
                            </li> 
                        ))}
                    </SwipeableList>
                    
                </ul>
            </div>
        )
    }

    render_target_item2(item){
        const object = this.state.explore_keywords[item]
        const proportion = object['proportion']
        return(
            <div>
                {this.render_detail_item('3', {'title':this.format_proportion(proportion), 'details':item, 'size':'l'})}
            </div>
        )
    }

    when_explore_keyword_target_clicked(item){
        const clone = structuredClone(this.state.explore_keywords)
        const object = clone[item]
        const proportion = object['proportion']
        this.setState({targeted_explore_keyword: item, default_explore_keyword_obligation: proportion})
        delete clone[item];
        this.setState({explore_keywords: clone})
    }







    render_wallet_default_settings_obligations_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_wallet_obligations_data()}
                    {this.render_detail_item('0')}
                    {this.render_wallet_obligations_data2()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_wallet_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_wallet_obligations_data2()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_wallet_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_wallet_obligations_data2()}
                    </div>
                </div>
            )
        }
    }

    render_wallet_obligations_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093cu']/* 'Default Wallet Obligation Settings.' */, 'details': this.props.app_state.loc['3093cv']/* 'Configure all your obligations targeted at the wallet section of e.' */, 'size': 'l' })}

                {this.render_detail_item('10', {'text':this.props.app_state.loc['3093cw']/* 'These settings only apply to E5 assets and not Coins and Ethers.' */, 'textsize':'10px', 'font':this.props.app_state.font})}
                {this.render_detail_item('0')}


                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093cx']/* 'Direct Transfer.' */, 'details': this.props.app_state.loc['3093cy']/* 'Set the default proportion for direct transfer actions.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_direct_transfer_obligation), 'details':this.props.app_state.loc['3093cz']/* 'Direct Transfer Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_direct_transfer_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}



                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093da']/* 'Contextual Transfer(iTransfer)' */, 'details': this.props.app_state.loc['3093db']/* 'Set the default proportion for contextual transfers in the iTransfer section.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_iTransfer_obligation), 'details':this.props.app_state.loc['3093dc']/* 'iTransfer Obligation' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_iTransfer_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}




                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093dd']/* 'Bill Fulfilment' */, 'details': this.props.app_state.loc['3093de']/* 'Set the default proportion for payments made to fulfil received bills.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_bill_payment_obligation), 'details':this.props.app_state.loc['3093df']/* 'Bill Fulfilment Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_bill_payment_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}




                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093dg']/* 'Token Acquisition.' */, 'details': this.props.app_state.loc['3093dh']/* 'Set the default proportion for payments made to acquire tokens.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_token_acquisition_obligation), 'details':this.props.app_state.loc['3093di']/* 'Token Acquisition Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_token_acquisition_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}




                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093fp']/* 'Certificate Transfer Obligation.' */, 'details': this.props.app_state.loc['3093fq']/* 'Set the default proportion for certificate transfers.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_certificate_transfer_obligation), 'details':this.props.app_state.loc['3093fr']/* 'Certificate Transfer Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_certificate_transfer_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                


            </div>
        )
    }

    render_wallet_obligations_data2(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093dj']/* 'Token Remarket' */, 'details': this.props.app_state.loc['3093dk']/* 'Set the default proportion for actions involving token dumping or selling.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_token_remarket_obligation), 'details':this.props.app_state.loc['3093ed']/* 'Token Remarket Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_token_remarket_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}



                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093dl']/* 'Royalty Payout.' */, 'details': this.props.app_state.loc['3093dm']/* 'Set the default proportion for actions involving royalty payouts from exchanges.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_royalty_payout_obligation), 'details':this.props.app_state.loc['3093dn']/* 'Royalty Payout Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_royalty_payout_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}



                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093do']/* 'Exchange Liquidity Deposit and Withdrawal.' */, 'details': this.props.app_state.loc['3093dp']/* 'Set the default proportion for actions involving depositing or withdrawing liquidity from a given exchange.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_liquidity_deposit_withdraw_obligation), 'details':this.props.app_state.loc['3093dq']/* 'Liquidity Deposit Withdraw Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_liquidity_deposit_withdraw_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}



                {/* {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093dr'] 'Trust Fee Reception.', 'details': this.props.app_state.loc['3093ds'] 'Set the default proportion for actions involving trust fee payments when tokens are spent from a given contract.', 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_trust_fee_obligation), 'details':this.props.app_state.loc['3093dt']'Trust Fee Obligation.', 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_trust_fee_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/> */}


                {/* default_certificate_acquisition_obligation:0, default_certificate_transfer_obligation:0, default_coupon_payment_obligation:0, */}

                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093fm']/* 'Certificate Mint Proportion.' */, 'details': this.props.app_state.loc['3093fn']/* 'SSet the default proportion for actions involving the minting of a certificate from an exchange.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_certificate_acquisition_obligation), 'details':this.props.app_state.loc['3093fo']/* 'Certificate Mint Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_certificate_acquisition_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}





                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093fs']/* 'Coupon Payout Obligation.' */, 'details': this.props.app_state.loc['3093ft']/* 'Set the default proportion for actions involving coupon payouts for certificate bonds.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_coupon_payment_obligation), 'details':this.props.app_state.loc['3093fu']/* 'Certificate Coupon Payout Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_coupon_payment_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                {this.render_detail_item('0')}
            </div>
        )
    }

    when_default_direct_transfer_obligation_proportion(number){
        this.setState({default_direct_transfer_obligation: number})
    }

    when_default_iTransfer_obligation_proportion(number){
        this.setState({default_iTransfer_obligation: number})
    }

    when_default_bill_payment_obligation_proportion(number){
        this.setState({default_bill_payment_obligation: number})
    }

    when_default_token_acquisition_obligation_proportion(number){
        this.setState({default_token_acquisition_obligation: number})
    }

    when_default_token_remarket_obligation_proportion(number){
        this.setState({default_token_remarket_obligation: number})
    }

    when_default_royalty_payout_obligation_proportion(number){
        this.setState({default_royalty_payout_obligation: number})
    }

    when_default_liquidity_deposit_withdraw_obligation_proportion(number){
        this.setState({default_liquidity_deposit_withdraw_obligation: number})
    }

    when_default_trust_fee_obligation_proportion(number){
        this.setState({default_trust_fee_obligation: number})
    }

    when_default_certificate_acquisition_obligation_proportion(number){
        this.setState({default_certificate_acquisition_obligation: number})
    }

    when_default_certificate_transfer_obligation_proportion(number){
        this.setState({default_certificate_transfer_obligation: number})
    }

    when_default_coupon_payment_obligation_proportion(number){
        this.setState({default_coupon_payment_obligation: number})
    }









    render_reserved_keywords_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_reserved_keywords_data()}
                    {this.render_detail_item('0')}
                    {this.render_set_reserved_keywords()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_reserved_keywords_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_reserved_keywords()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_reserved_keywords_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_reserved_keywords()}
                    </div>
                </div>
            )
        }
    }

    render_reserved_keywords_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093ek']/* 'Reserve Keywords.' */, 'details': this.props.app_state.loc['3093el']/* 'Reserve keywords from being used in the work and explore sections.' */, 'size': 'l' })}

                {this.render_detail_item('10', {'text':this.props.app_state.loc['3093em']/* 'These reservations will only be applied in the jobs, contractors and storefront section.' */, 'textsize':'10px', 'font':this.props.app_state.font})}
                <div style={{ height:10 }}/>

                <TextInput font={this.props.app_state.font} height={30} placeholder={this.props.app_state.loc['3093bl']/* 'Keyword...' */} when_text_input_field_changed={this.when_reserved_keyword_input_field_changed.bind(this)} text={this.state.reserved_keyword} theme={this.props.theme}/>

                <div style={{ height: 10 }} />
                <div onClick={() => this.add_reserved_keyword_obligation()}>
                    {this.render_detail_item('5', { 'text': this.props.app_state.loc['3093bo']/* 'Add Keyword' */, 'action': '' })}
                </div>
            </div>
        )
    }

    when_reserved_keyword_input_field_changed(text){
        this.setState({reserved_keyword: text})
    }

    add_reserved_keyword_obligation(){
        const keyword = this.state.reserved_keyword.trim().toLowerCase()

        if(keyword == ''){
            this.props.notify(this.props.app_state.loc['128']/* 'type something!' */, 1400)
        }
        // else if(this.hasWhiteSpace(keyword)){
        //     this.props.notify(this.props.app_state.loc['129']/* 'enter one word!' */, 1400)
        // }
        // else if(keyword.length > this.props.app_state.tag_size){
        //     this.props.notify(this.props.app_state.loc['3093bp']/* 'That word is too long.' */, 2400)
        // }
        else if(/[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(keyword)){
            this.props.notify(this.props.app_state.loc['162m'], 4400)/* You cant use special characters. */
        }
        else if(this.state.reserved_keywords.includes(keyword)){
            this.props.notify(this.props.app_state.loc['3093en']/* 'Youve already reserved that keyword' */, 5400)
        }
        else{
            const clone = this.state.reserved_keywords.slice()
            clone.push(keyword)
            this.setState({reserved_keywords: clone, reserved_keyword: ''})
        }
    }

    render_set_reserved_keywords(){
        const all_items = [].concat(this.state.reserved_keywords)
        const items = all_items.filter((keyword) => {
            return (keyword.startsWith(this.state.reserved_keyword.toLowerCase()) || this.state.reserved_keyword == '')
        }).slice(0, 15)

        if(items.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bu']/* 'Added Keywords' */, 'details': this.props.app_state.loc['3093eo']/* 'When you reserve a keyword, it will show here.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_empty_views(3)}
                </div>
            )
        }

        return(
            <div style={{}}>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bu']/* 'Added Keywords' */, 'details': this.props.app_state.loc['3093ep']/* 'All the keywords reserved for the two sections.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>
                <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                    <SwipeableList>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    <SwipeableListItem
                                        swipeLeft={{
                                        content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['3093eq']/* Delete */}</p>,
                                        action: () =>this.when_reserved_keyword_target_clicked(item)
                                        }}>
                                        <div style={{width:'100%', /* 'background-color':this.props.theme['send_receive_ether_background_color'] */}}>
                                            {this.render_detail_item('4', {'text':item, 'textsize':'12px', 'font':this.props.app_state.font})}
                                        </div>
                                    </SwipeableListItem>
                                </div>
                            </li> 
                        ))}
                    </SwipeableList>
                    
                </ul>
            </div>
        )
    }

    when_reserved_keyword_target_clicked(item){
        const clone = this.state.reserved_keywords.slice()
        const index = clone.indexOf(item)
        if(index != -1){
            clone.splice(index, 1)
        }
        this.setState({reserved_keywords: clone})
    }







    render_contract_beneficiaries_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_contract_beneficiaries_data()}
                    {this.render_detail_item('0')}
                    {this.render_set_beneficiaries()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_contract_beneficiaries_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_beneficiaries()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_contract_beneficiaries_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_beneficiaries()}
                    </div>
                </div>
            )
        }
    }

    render_contract_beneficiaries_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093ff']/* 'Sub-Contract Delegations' */, 'details': this.props.app_state.loc['3093es']/* 'Specify sub-contracts that may also be bundled with this contract during subscription.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.load_e5_selector_ui()}
                <div style={{ height:10 }}/>

                <div className="row">
                    <div className="col-11" style={{'margin': '0px 0px 0px 0px'}}>
                        <TextInput height={30} placeholder={this.props.app_state.loc['3093et']/* 'Contract Account...' */} when_text_input_field_changed={this.when_typed_contract_account_input_field_changed.bind(this)} text={this.state.typed_contract_account} theme={this.props.theme}/>
                    </div>
                    <div className="col-1" style={{'padding': '0px 0px 0px 0px'}} onClick={()=> this.search_contract_id()}>
                        <div className="text-end" style={{'padding': '5px 10px 0px 0px'}} >
                            <div className="text-end" >
                                {this.render_detail_item('17', {'src':this.props.theme['add_text'], 'style': { height:37, width:'auto' }})}
                            </div>
                        </div>
                    </div>
                </div>

                {this.render_detail_item('0')}

                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093gt']/* 'Delegation Qualifiers (Optional).' */, 'details': this.props.app_state.loc['3093gu']/* 'You may optionally specify a administrative region qualifier that the specified public contract\'s obligations will also apply for each subscriber.' */, 'size': 'l' })}

                <div style={{ height:10 }}/>
                <TextInput height={30} placeholder={this.props.app_state.loc['3093gx']/* 'Administrative Region...' */} when_text_input_field_changed={this.when_device_city_input_field_changed.bind(this)} text={this.state.device_city} theme={this.props.theme}/>

                <div style={{height:5}}/>
                {this.render_detail_item('1',{'active_tags':this.get_cities_from_typed_text(), 'indexed_option':'indexed', 'when_tapped':'when_city_selected'})}
                
                <div style={{height:5}}/>
                {this.render_currently_set_cities_for_contract()}

                <div style={{ height:10 }}/>
                {this.render_searched_contract()}

            </div>
        )
    }

    when_typed_contract_account_input_field_changed(text){
        this.setState({typed_contract_account: text})
    }

    load_e5_selector_ui(){
        var items = this.load_active_e5s()
        var items2 = [0, 1]
        return(
            <div style={{'margin':'3px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={()=>this.when_e5_clicked(item)}>
                            {this.render_e5_item(item)}
                        </li>
                    ))}
                    {items2.map(() => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                            {this.render_empty_horizontal_list_item()}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    load_active_e5s(){
        var active_e5s = []
        for(var i=0; i<this.props.app_state.e5s['data'].length; i++){
            var e5 = this.props.app_state.e5s['data'][i]
            if(this.props.app_state.e5s[e5].active == true){
                active_e5s.push(e5)
            }
        }
        return active_e5s
    }

    render_e5_item(item){
        var image = this.props.app_state.e5s[item].e5_img
        var details = this.props.app_state.e5s[item].token
        const opacity = this.state.contract_beneficiaries[item] == null ? 1.0 : 0.5
        if(this.state.selected_e5 == item){
            return(
                <div style={{opacity: opacity}}>
                    {this.render_detail_item('12', {'title':item, 'image':image,'details':details, 'size':'s'})}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '3px 5px 0px 5px'}}/>
                </div>
            )
        }else{
            return(
                <div style={{opacity: opacity}}>
                    {this.render_detail_item('12', {'title':item, 'image':image, 'details':details, 'size':'s'})}
                </div>
            )
        }
    }

    when_e5_clicked(item){
        this.setState({selected_e5: item})
    }

    async search_contract_id(){
        const typed_contract_account = this.state.typed_contract_account.trim().replace('e', '')
        const selected_e5 = this.state.selected_e5
        const typed_contract_e5_id = typed_contract_account+selected_e5

        if(isNaN(typed_contract_account) || parseInt(typed_contract_account) < 1001){
            this.props.notify(this.props.app_state.loc['3093eu']/* 'That ID is not valid.' */)
        }
        else if(typed_contract_e5_id == this.state.contract['e5_id']){
            this.props.notify(this.props.app_state.loc['3093ev']/* 'That account is the default.' */)
        }
        else{
            this.props.notify(this.props.app_state.loc['3093ew']/* 'Searching...' */)
            const type = await this.props.load_obligation_contract(typed_contract_account, selected_e5)
            this.setState({searched_contract_e5_id: typed_contract_e5_id})
            
            if(type != 30/* contract_object */){
                this.props.notify(this.props.app_state.loc['3093eu']/* 'That ID is not valid.' */)
            }
        }
    }

    render_searched_contract(){
        const all_contracts = this.get_all_sorted_objects(this.props.app_state.created_contracts)
        const searched_contract_e5_id = this.state.searched_contract_e5_id;
        const matching_contract = all_contracts.filter((object) => {
            return (object['e5_id'] == searched_contract_e5_id)
        })
        if(matching_contract.length == 0){
            return(
                <div>
                    {this.render_empty_object()}
                </div>
            )
        }else{
            return(
                <div onClick={() => this.when_searched_contract_clicked(matching_contract[0])}>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093gv']/* 'Matching Contract Found.' */, 'details': this.props.app_state.loc['3093gw']/* 'A contract matching the Id youve specified has been found. Tap it to add it together with the qualifier cities set above to your sub-contract list.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_contract(matching_contract[0])}
                </div>
            )
        }
    }

    when_searched_contract_clicked(object){
        const contract_type = object['ipfs'].contract_type || 'custom'
        if(object['e5_id'] == this.state.contract['e5_id']){
            this.props.notify(this.props.app_state.loc['3093ex']/* 'You cant set that contract.' */, 4400);
        }
        else if(contract_type != 'public'){
            this.props.notify(this.props.app_state.loc['3093ey']/* 'only public contracts are allowed.' */, 4400);
        }
        else{
            const clone = structuredClone(this.state.contract_beneficiaries)
            clone[object['e5_id']] = {
                'time': Date.now(),
                'cities': this.state.selected_device_cities
            }
            this.setState({contract_beneficiaries: clone, selected_device_cities:[]})
        }
        
    }

    render_set_beneficiaries(){
        const items = Object.keys(this.state.contract_beneficiaries)
        if(items.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093ez']/* 'Added Sub-Contracts.' */, 'details': this.props.app_state.loc['3093fa']/* 'When you set a sub-contract, it will show here.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_empty_object()}
                </div>
            )
        }
        return(
            <div style={{}}>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093ez']/* 'Added Sub-Contracts.' */, 'details': this.props.app_state.loc['3093fb']/* 'All the sub-contract set to be included when subscribing to this public contract\'s obligations.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>
                <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                    <SwipeableList>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    <SwipeableListItem
                                        swipeLeft={{
                                        content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['3093eq']/* Delete */}</p>,
                                        action: () =>this.when_beneficiary_item_clicked(item)
                                        }}>
                                        <div style={{width:'100%'}}>
                                            {this.render_contract_data(item)}
                                        </div>
                                    </SwipeableListItem>
                                </div>
                            </li> 
                        ))}
                    </SwipeableList>
                    
                </ul>
            </div>
        )
    }

    render_contract_data(item){
        const object = this.get_contract_object(item)
        const time_added = this.state.contract_beneficiaries[item]['time']
        const cities_added = this.state.contract_beneficiaries[item]['cities']
        const time_message = new Date(time_added).toLocaleString()+' • '+ this.get_time_difference(time_added/1000)
        return(
            <div>
                {this.render_contract(object)}
                {this.render_currently_set_cities_in_subcontract(cities_added)}
                {this.render_detail_item('4', {'text':time_message, 'textsize':'11px', 'font':this.props.app_state.font})}
            </div>
        )
    }

    render_currently_set_cities_in_subcontract(items){
        const items2 = [1, 2]
        return(
            <div style={{'margin':'3px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                            {this.render_detail_item('4', {'text':item, 'textsize':'12px', 'font':this.props.app_state.font})}
                        </li>
                    ))}
                    {items.length == 0 && items2.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                            {this.render_empty_horizontal_list_item()}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    get_contract_object(item, e5){
        const all_contracts = this.props.app_state.created_contracts[e5] || []
        const matching_contract = all_contracts.filter((object) => {
            return (object['e5_id'] == item)
        })
        return matching_contract[0]
    }

    when_beneficiary_item_clicked(item){
        const clone = structuredClone(this.state.contract_beneficiaries)
        delete clone[item]
        this.setState({contract_beneficiaries: clone})
    }



    when_device_city_input_field_changed(text){
        this.setState({device_city: text.toLowerCase()})
    }

    get_cities_from_typed_text(){
        var typed_text = this.state.device_city.trim().toLowerCase()
        var all_cities = this.props.app_state.all_cities
        var specific_cities = []
        var device_country = this.props.app_state.device_country_code

        if(typed_text != ''){
            specific_cities = all_cities.filter(function (el) {
                return (el['admin'].toLowerCase().startsWith(typed_text) || el['admin'].toLowerCase() == typed_text) && el['country'].startsWith(device_country)
            });
        }else{
            specific_cities = all_cities.filter(function (el) {
                return el['country'].startsWith(device_country)
            });
        }
        

        const selected_cities = []
        specific_cities.forEach(city_obj => {
            const city = city_obj['admin']
            if(!selected_cities.includes(city)){
                selected_cities.push(city)
            }
        });
        

        return selected_cities.slice(0, 7);
    }

    when_city_selected(tag, pos){
        if(tag != 'e'){
            const clone = this.state.selected_device_cities.slice()
            if(!clone.includes(tag)){
                clone.push(tag)
            }
            this.setState({selected_device_cities: clone, device_city:''})
        } 
    }

    render_currently_set_cities_for_contract(){
        const items = [].concat(this.state.selected_device_cities)
        const items2 = [1, 2]

        return(
            <div style={{'margin':'3px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={() => this.when_city_clicked(item)}>
                            {this.render_detail_item('4', {'text':item, 'textsize':'13px', 'font':this.props.app_state.font})}
                        </li>
                    ))}
                    {items.length == 0 && items2.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                            {this.render_empty_horizontal_list_item()}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    when_city_clicked(item){
        const clone = this.state.selected_device_cities.slice()
        const index = clone.indexOf(item)
        if(index != -1){
            clone.splice(index, 1)
        }
        this.setState({selected_device_cities: clone})
    }












    render_recognised_certificates_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_recognised_certificate_authorities_data()}
                    {this.render_detail_item('0')}
                    {this.render_set_certificate_authorities()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_recognised_certificate_authorities_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_certificate_authorities()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_recognised_certificate_authorities_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_certificate_authorities()}
                    </div>
                </div>
            )
        }
    }

    render_recognised_certificate_authorities_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093fy']/* 'Recognised Certificates.' */, 'details': this.props.app_state.loc['3093fz']/* 'You may also specify certificate issuing objects as recognised and verified certificates to issue out certificates that will be regarded as valid.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                <div style={{'width':'98%'}}>
                    <div className="row">
                        <div className="col-11" style={{'margin': '0px 0px 0px 0px'}}>
                            <TextInput height={30} placeholder={this.props.app_state.loc['3093ga']/* 'Certificate Object Id...' */} when_text_input_field_changed={this.when_typed_certificate_account_input_field_changed.bind(this)} text={this.state.typed_certificate_account} theme={this.props.theme}/>
                        </div>
                        <div className="col-1" style={{'padding': '0px 0px 0px 0px'}} onClick={()=> this.search_certificate_id()}>
                            <div className="text-end" style={{'padding': '5px 10px 0px 0px'}} >
                                <div className="text-end" >
                                    {this.render_detail_item('17', {'src':this.props.theme['add_text'], 'style': { height:37, width:'auto' }})}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div style={{height:10}}/>

                {this.render_searched_certificate()}
            </div>
        )
    }

    render_set_certificate_authorities(){
        const items = [].concat(this.state.verified_certificates)
        if(items.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093gc']/* 'Added Certificates.' */, 'details': this.props.app_state.loc['3093gd']/* 'When you add a certificate authority, it will show here.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_empty_object()}
                </div>
            )
        }
        return(
            <div style={{}}>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093gc']/* 'Added Certificates.' */, 'details': this.props.app_state.loc['3093ge']/* 'All the verified certificate authorities are shown below.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>
                <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                    <SwipeableList>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    <SwipeableListItem
                                        swipeLeft={{
                                        content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['3093eq']/* Delete */}</p>,
                                        action: () =>this.when_certificate_item_clicked(item, index)
                                        }}>
                                        <div style={{width:'100%', 'padding': '2px 5px 2px 5px'}}>
                                            {this.render_certificate(this.get_certificate_object(item))}
                                        </div>
                                    </SwipeableListItem>
                                </div>
                            </li> 
                        ))}
                    </SwipeableList>
                    
                </ul>
            </div>
        )
    }

    when_typed_certificate_account_input_field_changed(text){
        this.setState({typed_certificate_account: text})
    }

    async search_certificate_id(){
        const typed_certificate_account = this.state.typed_certificate_account.trim().replace('e', '')
        const selected_e5 = this.state.e5
        const typed_certificate_e5_id = typed_certificate_account+selected_e5

        if(isNaN(typed_certificate_account) || parseInt(typed_certificate_account) < 1001){
            this.props.notify(this.props.app_state.loc['3093eu']/* 'That ID is not valid.' */)
        }
        else{
            this.props.notify(this.props.app_state.loc['3093ew']/* 'Searching...' */)
            const type = await this.props.load_obligation_contract(typed_certificate_account, selected_e5)
            this.setState({searched_certificate_e5_id: typed_certificate_e5_id})
            
            if(type != 31/* 31(token_exchange) */){
                this.props.notify(this.props.app_state.loc['3093eu']/* 'That ID is not valid.' */)
            }
        }
    }

    get_certificate_object(id){
        const all_certificates = this.props.app_state.created_certificates[this.state.contract['e5']]
        const matching_certificate = all_certificates.filter((object) => {
            return (object['id'] == id)
        })
        return matching_certificate[0]
    }

    render_searched_certificate(){
        const all_certificates = this.get_all_sorted_objects(this.props.app_state.created_certificates)
        const searched_certificate_e5_id = this.state.searched_certificate_e5_id;
        const matching_certificate = all_certificates.filter((object) => {
            return (object['e5_id'] == searched_certificate_e5_id)
        })
        if(matching_certificate.length == 0){
            return(
                <div>
                    {this.render_empty_object()}
                </div>
            )
        }else{
            return(
                <div onClick={() => this.when_searched_certificate_clicked(matching_certificate[0])}>
                    {this.render_certificate(matching_certificate[0])}
                </div>
            )
        }
    }

    render_certificate(object){
        const item = this.format_certificate_item(object)
        var background_color = this.props.theme['card_background_color']
        var card_shadow_color = this.props.theme['card_shadow_color']

        return(
                <div style={{height:'auto', width:'100%', 'background-color': background_color, 'border-radius': '15px','padding':'5px 5px 0px 0px', 'box-shadow': '0px 0px 1px 2px '+card_shadow_color}}>
                    <div style={{'padding': '0px 0px 0px 5px'}}>
                        {this.render_detail_item('1', item['tags'])}
                        <div style={{height: 10}}/>
                        <div style={{'padding': '0px 0px 0px 0px'}}>
                            {this.render_detail_item('3', item['id'])}
                        </div>
                        <div style={{'padding': '20px 0px 0px 0px'}}>
                            {this.render_detail_item('2', item['age'])}
                        </div>
                    </div>         
                </div>
            )
    }

    format_certificate_item(object){
        var tags = object['ipfs'] == null ? ['Certificate'] : [].concat(object['ipfs'].entered_indexing_tags)
        var title = object['ipfs'] == null ? 'Certificate ID' : object['ipfs'].entered_title_text
        var age = object['event'].returnValues.p5
        var time = object['event'].returnValues.p4
        var sender = this.get_senders_name_or_you(object['author'], object);
        return {
            'tags':{'active_tags':tags, 'index_option':'indexed', 'selected_tags':this.props.app_state.explore_section_tags, 'when_tapped':'select_deselect_tag'},
            'id':{'title':'• '+number_with_commas(object['id'])+sender, 'details':title, 'size':'l', 'title_image':this.props.app_state.e5s[object['e5']].e5_img, 'border_radius':'0%'},
            'age':{'style':'s', 'title':'', 'subtitle':'', 'barwidth':this.get_number_width(age), 'number':`${number_with_commas(age)}`, 'barcolor':'', 'relativepower':`${this.get_time_difference(time)}`, 'number_when_tapped':`${new Date(time*1000).toLocaleDateString(undefined, { weekday: 'short' })} ${(new Date(time*1000).toLocaleString())}` },
        }
    }

    when_searched_certificate_clicked(object){
        const clone = this.state.verified_certificates.slice()

        if(clone.includes(object['id'])){
            this.props.notify(this.props.app_state.loc['3093gb']/* 'Youve already added this certificate.' */, 4400);
        }
        else{
            clone.push(object['id'])
            this.setState({verified_certificates: clone})
        }
        
    }

    when_certificate_item_clicked(item, index){
        const clone = this.state.verified_certificates.slice()
        clone.splice(index, 1)
        this.setState({verified_certificates: clone})
    }











    render_throttled_accounts_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_throttled_accounts_data()}
                    {this.render_detail_item('0')}
                    {this.render_set_throttled_addresses()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_throttled_accounts_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_throttled_addresses()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_throttled_accounts_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_throttled_addresses()}
                    </div>
                </div>
            )
        }
    }

    render_throttled_accounts_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093gg']/* 'Throttle An Address.' */, 'details': this.props.app_state.loc['3093gh']/* 'Substantially reduce an address\' spending and transaction capabilities on e.' */, 'size': 'l' })}
                <div style={{ height: 10 }} />

                <TextInput font={this.props.app_state.font} height={60} placeholder={this.props.app_state.loc['3093gi']/* 'Address...' */} when_text_input_field_changed={this.when_throttled_address_input_field_changed.bind(this)} text={this.state.throttled_address} theme={this.props.theme}/>

                <div style={{ height: 10 }} />
                <div onClick={() => this.add_throttled_address()}>
                    {this.render_detail_item('5', { 'text': this.props.app_state.loc['3093gj']/* 'Add Address.' */, 'action': '' })}
                </div>

                {this.render_detail_item('0')}
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3055ug']/* 'Restrict Object Accounts.' */, 'details': this.props.app_state.loc['3055uh']/* 'You may also restrict access to specific objects such as contracts and subscriptions.' */, 'size': 'l' })}
                <div style={{ height: 10 }} />

                <TextInput font={this.props.app_state.font} height={30} placeholder={this.props.app_state.loc['3055ui']/* 'Account Id...' */} when_text_input_field_changed={this.when_throttled_account_input_field_changed.bind(this)} text={this.state.throttled_account} theme={this.props.theme}/>
                <div style={{ height:10 }}/>

                {this.load_e5_selector_ui()}
                <div style={{ height:10 }}/>

                <div style={{ height: 10 }} />
                <div onClick={() => this.add_throttled_account()}>
                    {this.render_detail_item('5', { 'text': this.props.app_state.loc['3093gq']/* 'Add Account.' */, 'action': '' })}
                </div>
            </div>
        )
    }

    when_throttled_address_input_field_changed(text){
        this.setState({throttled_address: text})
    }

    when_throttled_account_input_field_changed(text){
        this.setState({throttled_account: text})
    }

    add_throttled_address(){
        const add = this.state.throttled_address
        if(add == ''){
            this.props.notify(this.props.app_state.loc['128']/* 'type something!' */, 1400)
        }
        else if(!this.isValidAddress(add)){
            this.props.notify(this.props.app_state.loc['3093gk']/* 'That address isnt valid.' */, 5400)
        }else{
            const clone = this.state.throttled_addresses.slice()
            clone.push({'add':add, 'time': Date.now()})
            this.setState({throttled_addresses: clone, throttled_address:''})
        }
    }

    add_throttled_account(){
        const account = this.state.throttled_account
        const e5 = this.state.selected_e5 || this.state.e5
        if(account == ''){
            this.props.notify(this.props.app_state.loc['128']/* 'type something!' */, 1400)
        }
        else if(isNaN(account) || parseInt(account) < 1000){
            this.props.notify(this.props.app_state.loc['3055uj']/* 'That account isnt valid.' */, 5400)
        }else{
            const clone = this.state.throttled_accounts.slice()
            clone.push({'acc':parseInt(account), 'time': Date.now(), 'e5':e5})
            this.setState({throttled_accounts: clone, throttled_account:''})
        }
    }

    isValidAddress = (adr) => {
        try {
            const web3 = new Web3()
            web3.utils.toChecksumAddress(adr)
            return true
        } catch (e) {
            return false
        }
    }

    render_set_throttled_addresses(){
        const all_items = [].concat(this.state.throttled_addresses, this.state.throttled_accounts)
        const items = all_items.filter((keyword) => {
            if(keyword['add'] != null){
                return (keyword['add'].toString().startsWith(this.state.throttled_address.toLowerCase()) || this.state.throttled_address == '')
            }else{
                return (keyword['acc'].toString().startsWith(this.state.throttled_account.toLowerCase()) || this.state.throttled_account == '')
            }
        }).slice(0, 15);

        if(items.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093gl']/* 'Throttled Addresses.' */, 'details': this.props.app_state.loc['3093gm']/* 'When you throttle an address, it will show here.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_empty_views(3)}
                </div>
            )
        }

        return(
            <div style={{}}>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093gl']/* 'Throttled Addresses.' */, 'details': this.props.app_state.loc['3093gn']/* 'All the throttled addresses that have been set.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>
                <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                    <SwipeableList>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    <SwipeableListItem
                                        swipeLeft={{
                                        content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['3093eq']/* Delete */}</p>,
                                        action: () =>this.when_throttled_address_target_clicked(item)
                                        }}>
                                        <div style={{width:'100%'}}>
                                            {this.render_account_or_address(item)}
                                        </div>
                                    </SwipeableListItem>
                                </div>
                            </li> 
                        ))}
                    </SwipeableList>
                    
                </ul>
            </div>
        )
    }

    render_account_or_address(item){
        if(item['add'] != null){
            return (
                <div onClick={() => this.copy_to_clipboard(item['add'])}>
                    {this.render_detail_item('3', {'title':start_and_end(item['add']), 'details':this.props.app_state.loc['3093go']/* 'Throttled on $' */.replace('$', (new Date(item['time']).toLocaleString())), 'size':'l'})}
                </div>
            )
        }else{
            var image = this.props.app_state.e5s[item['e5']].e5_img
            return (
                <div onClick={() => this.copy_to_clipboard(item['acc'])}>
                    {this.render_detail_item('3', {'title':number_with_commas(item['acc']), 'details':this.props.app_state.loc['3093go']/* 'Throttled on $' */.replace('$', (new Date(item['time']).toLocaleString())), 'size':'l', 'title_image':image})}
                </div>
            )
        }
    }

    when_throttled_address_target_clicked(item){
        if(item['add'] != null){
            const clone = this.state.throttled_addresses.slice()
            const index = clone.findIndex((value) => {
                return value['add'] == item['add']
            })
            if(index != -1){
                clone.splice(index, 1)
            }
            this.setState({throttled_addresses: clone})
        }else{
            const clone = this.state.throttled_accounts.slice()
            const index = clone.findIndex((value) => {
                return value['acc'] == item['acc']
            })
            if(index != -1){
                clone.splice(index, 1)
            }
            this.setState({throttled_accounts: clone})
        }
    }

    copy_to_clipboard(text){
        navigator.clipboard.writeText(text)
        this.props.notify(this.props.app_state.loc['3093gp']/* 'Copied to Clipboard.' */, 1500)
    }









    render_recipient_accounts_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_recipient_accounts_data()}
                    {this.render_detail_item('0')}
                    {this.render_set_contract_recipients()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_recipient_accounts_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_contract_recipients()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_recipient_accounts_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_contract_recipients()}
                    </div>
                </div>
            )
        }
    }

    render_recipient_accounts_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093gy']/* 'Recipient Accounts.' */, 'details': this.props.app_state.loc['3093ha']/* 'Specify the public contracts that will be the recipients of the obligation fulfilment payments.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                <div style={{width: '98%'}}>
                    <div className="row">
                        <div className="col-11">
                            <TextInput height={30} placeholder={this.props.app_state.loc['3093et']/* 'Contract Account...' */} when_text_input_field_changed={this.when_typed_recipient_contract_account_input_field_changed.bind(this)} text={this.state.typed_contract_account2} theme={this.props.theme}/>
                        </div>
                        <div className="col-1" onClick={()=> this.search_contract_id2()}>
                            <div className="text-end" style={{'padding': '5px 10px 0px 0px'}} >
                                <div className="text-end">
                                    {this.render_detail_item('17', {'src':this.props.theme['add_text'], 'style': { height:37, width:'auto' }})}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ height:10 }}/>
                {this.render_searched_contract2()}
            </div>
        )
    }
    
    when_typed_recipient_contract_account_input_field_changed(text){
        this.setState({typed_contract_account2: text})
    }

    async search_contract_id2(){
        const typed_contract_account = this.state.typed_contract_account2.trim().replace('e', '')
        const selected_e5 = this.state.selected_e5
        const typed_contract_e5_id = typed_contract_account+selected_e5

        if(isNaN(typed_contract_account) || parseInt(typed_contract_account) < 1001){
            this.props.notify(this.props.app_state.loc['3093eu']/* 'That ID is not valid.' */)
        }
        else if(typed_contract_e5_id == this.state.contract['e5_id']){
            this.props.notify(this.props.app_state.loc['3093ev']/* 'That account is the default.' */)
        }
        else{
            this.props.notify(this.props.app_state.loc['3093ew']/* 'Searching...' */)
            const type = await this.props.load_obligation_contract(typed_contract_account, selected_e5)
            this.setState({searched_contract_e5_id2: typed_contract_e5_id})
            
            if(type != 30/* contract_object */){
                this.props.notify(this.props.app_state.loc['3093eu']/* 'That ID is not valid.' */)
            }
        }
    }

    render_searched_contract2(){
        const all_contracts = this.get_all_sorted_objects(this.props.app_state.created_contracts)
        const searched_contract_e5_id = this.state.searched_contract_e5_id2;
        const matching_contract = all_contracts.filter((object) => {
            return (object['e5_id'] == searched_contract_e5_id)
        })
        if(matching_contract.length == 0){
            return(
                <div>
                    {this.render_empty_object()}
                </div>
            )
        }else{
            return(
                <div onClick={() => this.when_searched_contract_clicked2(matching_contract[0])}>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093gv']/* 'Matching Contract Found.' */, 'details': this.props.app_state.loc['3093hb']/* 'A contract matching the Id youve specified has been found. Tap it to add it as the primary recipient account in the E5 youve selected.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_contract(matching_contract[0])}
                </div>
            )
        }
    }

    when_searched_contract_clicked2(object){
        const contract_type = object['ipfs'].contract_type || 'custom'
        if(object['e5_id'] == this.state.contract['e5_id']){
            this.props.notify(this.props.app_state.loc['3093ex']/* 'You cant set that contract.' */, 4400);
        }
        else if(contract_type != 'public'){
            this.props.notify(this.props.app_state.loc['3093ey']/* 'only public contracts are allowed.' */, 4400);
        }
        else{
            const clone = structuredClone(this.state.contract_payment_recipients)
            clone[object['e5']] = object['id']
            this.setState({contract_payment_recipients: clone})
        }
        
    }

    render_set_contract_recipients(){
        const items = Object.keys(this.state.contract_payment_recipients)
        if(items.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093hc']/* 'Public Contract Payment Recipients' */, 'details': this.props.app_state.loc['3093hd']/* 'When you set a contract recipient, it will show here.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_empty_object()}
                </div>
            )
        }
        return(
            <div style={{}}>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093hc']/* 'Public Contract Payment Recipients' */, 'details': this.props.app_state.loc['3093he']/* 'All the public contracts set to receive obligation fulfilment payments.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>
                <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                    <SwipeableList>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    <SwipeableListItem
                                        swipeLeft={{
                                        content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['3093eq']/* Delete */}</p>,
                                        action: () =>this.when_payment_recipient_item_clicked(item)
                                        }}>
                                        <div style={{width:'100%'}}>
                                            {this.render_contract(this.get_contract_object(this.state.contract_payment_recipients[item], item))}
                                        </div>
                                    </SwipeableListItem>
                                </div>
                            </li> 
                        ))}
                    </SwipeableList>
                    
                </ul>
            </div>
        )
    }

    when_payment_recipient_item_clicked(item){
        const clone = structuredClone(this.state.contract_payment_recipients)
        delete clone[item]
        this.setState({contract_payment_recipients: clone})
    }














    render_paybound_default_settings_obligations_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_paybound_default_obligations_data()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_paybound_default_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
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
                        {this.render_paybound_default_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_empty_views(3)}
                    </div>
                </div>
            )
        }
    }
    
    render_paybound_default_obligations_data(){
        const active_end_mint_limit = this.calculate_proportion(this.get_active_mint_limit(3), this.state.default_upper_pay_bound)
        const active_spend_mint_limit = this.calculate_proportion(this.get_active_mint_limit(5), this.state.default_upper_pay_bound)

        const active_end_mint_bottom = this.calculate_proportion(this.get_active_mint_limit(3), this.state.default_lower_pay_bound)
        const active_spend_mint_bottom = this.calculate_proportion(this.get_active_mint_limit(5), this.state.default_lower_pay_bound)
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093hh']/* 'Default Pay-Bound Obligations' */, 'details': this.props.app_state.loc['3093hi']/* 'Configure the default minimum and maximum pay received by contractors for work done.' */, 'size': 'l' })}

                {this.render_detail_item('10', {'text':this.props.app_state.loc['3093hm']/* 'You\'re setting proportions here that will be used with the network mint and buy limits to determine the final limits.' */, 'textsize':'12px', 'font':this.props.app_state.font})}
                {this.render_detail_item('0')}


                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093hj']/* 'Upper Bounds' */, 'details': this.props.app_state.loc['3093hk']/* 'The maximum amount a contractor can make for work done if no keyword target is found. If set to 0, the bound will be unlimited.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                <div style={{'background-color': this.props.theme['card_background_color'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '20px 0px 5px 0px','border-radius': '8px' }}>
                    <p style={{'color': this.props.theme['primary_text_color'], 'font-size': '11px', height: 7, 'margin':'0px 0px 20px 10px', 'font-family': this.props.app_state.font}} className="fw-bold">{this.props.app_state.loc['3093hl']/* 'Current Default Upper Pay-Bounds' */}</p>

                    {this.render_detail_item('2', { 'style':'s', 'title':'', 'subtitle':'', 'barwidth':this.calculate_bar_width(active_end_mint_limit), 'number':this.format_account_balance_figure(active_end_mint_limit), 'barcolor':'#606060', 'relativepower':this.props.app_state.loc['3078']/* END */, })}

                    {this.render_detail_item('2', { 'style':'s', 'title':'', 'subtitle':'', 'barwidth':this.calculate_bar_width(active_spend_mint_limit),
                    'number':this.format_account_balance_figure(active_spend_mint_limit), 'barcolor':'#606060', 'relativepower':this.props.app_state.loc['3079']/* 'SPEND' */, })}
                </div>

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_upper_pay_bound_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                
                
                {this.render_detail_item('0')}


                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093hn']/* 'Lower Bounds' */, 'details': this.props.app_state.loc['3093ho']/* 'The minimum amount a contractor can make for work done if no keyword target is found.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                <div style={{'background-color': this.props.theme['card_background_color'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '20px 0px 5px 0px','border-radius': '8px' }}>
                    <p style={{'color': this.props.theme['primary_text_color'], 'font-size': '11px', height: 7, 'margin':'0px 0px 20px 10px', 'font-family': this.props.app_state.font}} className="fw-bold">{this.props.app_state.loc['3093hp']/* 'Current Default Lower Pay-Bounds' */}</p>

                    {this.render_detail_item('2', { 'style':'s', 'title':'', 'subtitle':'', 'barwidth':this.calculate_bar_width(active_end_mint_bottom), 'number':this.format_account_balance_figure(active_end_mint_bottom), 'barcolor':'#606060', 'relativepower':this.props.app_state.loc['3078']/* END */, })}

                    {this.render_detail_item('2', { 'style':'s', 'title':'', 'subtitle':'', 'barwidth':this.calculate_bar_width(active_spend_mint_bottom),
                    'number':this.format_account_balance_figure(active_spend_mint_bottom), 'barcolor':'#606060', 'relativepower':this.props.app_state.loc['3079']/* 'SPEND' */, })}
                </div>

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_lower_pay_bound_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>

            </div>
        )   
    }
    
    get_active_mint_limit(token_id){
        const e5 = this.state.contract['e5']
        if(this.props.app_state.created_token_object_mapping[e5] == null || this.props.app_state.created_token_object_mapping[e5][token_id] == null){
            if(e5 == 'E25') return bigInt('35000000') / 10;
            else if(e5 == 'E35') return bigInt('3500000') / 10;
            else return bigInt('72000000') /10;
        }else{
            let active_block_limit_reduction_proportion = this.props.app_state.created_token_object_mapping[e5][token_id]['data'][2][6/* <6>active_block_limit_reduction_proportion (denominator -> 10**18) */]

            if(active_block_limit_reduction_proportion == 0){
                active_block_limit_reduction_proportion = bigInt('100e16')
            }

            const mint_limit = this.props.app_state.created_token_object_mapping[e5][token_id]['data'][1][0/* <0>default_exchange_amount_buy_limit */]

            const active_mint_limit =  ((active_block_limit_reduction_proportion / 10**18) * mint_limit).toLocaleString('fullwide', {useGrouping:false})
            return bigInt(active_mint_limit)
        }
    }

    calculate_proportion(number, proportion){
        return bigInt(number).multiply(proportion).divide('100e16')
    }

    when_default_upper_pay_bound_proportion(number){
        this.setState({default_upper_pay_bound: number})
    }

    when_default_lower_pay_bound_proportion(number){
        this.setState({default_lower_pay_bound: number})
    }











    render_paybound_keyword_target_settings_obligations_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_paybound_keyword_target_settings_obligations_data()}
                    {this.render_detail_item('0')}
                    {this.render_set_paybound_keywords()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_paybound_keyword_target_settings_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_paybound_keywords()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_paybound_keyword_target_settings_obligations_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_paybound_keywords()}
                    </div>
                </div>
            )
        }
    }
    
    render_paybound_keyword_target_settings_obligations_data(){
        const active_end_mint_limit = this.calculate_proportion(this.get_active_mint_limit(3), this.state.default_target_upper_pay_bound)
        const active_spend_mint_limit = this.calculate_proportion(this.get_active_mint_limit(5), this.state.default_target_upper_pay_bound)

        const active_end_mint_bottom = this.calculate_proportion(this.get_active_mint_limit(3), this.state.default_target_lower_pay_bound)
        const active_spend_mint_bottom = this.calculate_proportion(this.get_active_mint_limit(5), this.state.default_target_lower_pay_bound)
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bg']/* 'Keyword Target Obligation Settings.' */, 'details': this.props.app_state.loc['3093hq']/* 'Configure the keywords that when used, will activate the paybounds you specify below.' */, 'size': 'l' })}

                {this.render_detail_item('10', {'text':this.props.app_state.loc['3093hr']/* 'These keywords targets will be applied in jobs and contractor work exclusively.' */, 'textsize':'10px', 'font':this.props.app_state.font})}

                {this.render_detail_item('0')}

                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bj']/* 'New Targeted Keyword' */, 'details': this.props.app_state.loc['3093bk']/* 'Type a keyword you wish to target with a specified obligation.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                <TextInput font={this.props.app_state.font} height={30} placeholder={this.props.app_state.loc['3093bl']/* 'Keyword...' */} when_text_input_field_changed={this.when_targeted_paybound_keyword_input_field_changed.bind(this)} text={this.state.targeted_paybound_keyword} theme={this.props.theme}/>

                {this.render_detail_item('0')}


                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093hj']/* 'Upper Bounds' */, 'details': this.props.app_state.loc['3093hk']/* 'The maximum amount a contractor can make for work done if no keyword target is found. If set to 0, the bound will be unlimited.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                <div style={{'background-color': this.props.theme['card_background_color'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '20px 0px 5px 0px','border-radius': '8px' }}>
                    <p style={{'color': this.props.theme['primary_text_color'], 'font-size': '11px', height: 7, 'margin':'0px 0px 20px 10px', 'font-family': this.props.app_state.font}} className="fw-bold">{this.props.app_state.loc['3093hl']/* 'Current Default Upper Pay-Bounds' */}</p>

                    {this.render_detail_item('2', { 'style':'s', 'title':'', 'subtitle':'', 'barwidth':this.calculate_bar_width(active_end_mint_limit), 'number':this.format_account_balance_figure(active_end_mint_limit), 'barcolor':'#606060', 'relativepower':this.props.app_state.loc['3078']/* END */, })}

                    {this.render_detail_item('2', { 'style':'s', 'title':'', 'subtitle':'', 'barwidth':this.calculate_bar_width(active_spend_mint_limit),
                    'number':this.format_account_balance_figure(active_spend_mint_limit), 'barcolor':'#606060', 'relativepower':this.props.app_state.loc['3079']/* 'SPEND' */, })}
                </div>

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_keyword_upper_pay_bound_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
                
                
                {this.render_detail_item('0')}


                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093hn']/* 'Lower Bounds' */, 'details': this.props.app_state.loc['3093ho']/* 'The minimum amount a contractor can make for work done if no keyword target is found.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                <div style={{'background-color': this.props.theme['card_background_color'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '20px 0px 5px 0px','border-radius': '8px' }}>
                    <p style={{'color': this.props.theme['primary_text_color'], 'font-size': '11px', height: 7, 'margin':'0px 0px 20px 10px', 'font-family': this.props.app_state.font}} className="fw-bold">{this.props.app_state.loc['3093hp']/* 'Current Default Lower Pay-Bounds' */}</p>

                    {this.render_detail_item('2', { 'style':'s', 'title':'', 'subtitle':'', 'barwidth':this.calculate_bar_width(active_end_mint_bottom), 'number':this.format_account_balance_figure(active_end_mint_bottom), 'barcolor':'#606060', 'relativepower':this.props.app_state.loc['3078']/* END */, })}

                    {this.render_detail_item('2', { 'style':'s', 'title':'', 'subtitle':'', 'barwidth':this.calculate_bar_width(active_spend_mint_bottom),
                    'number':this.format_account_balance_figure(active_spend_mint_bottom), 'barcolor':'#606060', 'relativepower':this.props.app_state.loc['3079']/* 'SPEND' */, })}
                </div>

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_keyword_lower_pay_bound_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>

                <div style={{ height: 10 }} />
                <div onClick={() => this.add_paybound_keyword_obligation()}>
                    {this.render_detail_item('5', { 'text': this.props.app_state.loc['3093bo']/* 'Add Keyword' */, 'action': '' })}
                </div>
            </div>
        )
    }

    when_targeted_paybound_keyword_input_field_changed(text){
        this.setState({targeted_paybound_keyword: text})
    }

    when_keyword_upper_pay_bound_proportion(number){
        this.setState({default_target_upper_pay_bound: number})
    }

    when_keyword_lower_pay_bound_proportion(number){
        this.setState({default_target_lower_pay_bound: number})
    }

    add_paybound_keyword_obligation(){
        const keyword = this.state.targeted_paybound_keyword.trim().toLowerCase()
        const upper_proportion = this.state.default_target_upper_pay_bound
        const lower_proportion = this.state.default_target_lower_pay_bound

        if(keyword == ''){
            this.props.notify(this.props.app_state.loc['128']/* 'type something!' */, 1400)
        }
        // else if(this.hasWhiteSpace(keyword)){
        //     this.props.notify(this.props.app_state.loc['129']/* 'enter one word!' */, 1400)
        // }
        // else if(keyword.length > this.props.app_state.tag_size){
        //     this.props.notify(this.props.app_state.loc['3093bp']/* 'That word is too long.' */, 2400)
        // }
        else if(/[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(keyword)){
            this.props.notify(this.props.app_state.loc['162m'], 4400)/* You cant use special characters. */
        }
        else if(lower_proportion > upper_proportion){
            this.props.notify(this.props.app_state.loc['3093hv'], 6400)/* 'The lower bounds cannot be higher than the upper bounds.' */
        }
        else{
            const clone = structuredClone(this.state.paybound_keywords)
            clone[keyword] = {'upper': upper_proportion, 'lower':lower_proportion}
            this.setState({paybound_keywords: clone, targeted_paybound_keyword: ''})
        }
    }

    render_set_paybound_keywords(){
        const items = [].concat(Object.keys(this.state.paybound_keywords))

        if(items.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bu']/* 'Added Keywords' */, 'details': this.props.app_state.loc['3093bv']/* 'When you add an obligation, it will show here.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_empty_views(3)}
                </div>
            )
        }

        return(
            <div style={{}}>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bu']/* 'Added Keywords' */, 'details': this.props.app_state.loc['3093hs']/* 'All the keywords targeted for paybound obligations.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>
                <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                    <SwipeableList>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    <SwipeableListItem
                                        swipeLeft={{
                                        content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['3093bt']/* Edit */}</p>,
                                        action: () =>this.when_paybound_keyword_target_clicked(item)
                                        }}>
                                        <div style={{width:'100%', /* 'background-color':this.props.theme['send_receive_ether_background_color'] */}}>
                                            {this.render_target_item3(item)}
                                        </div>
                                    </SwipeableListItem>
                                </div>
                            </li> 
                        ))}
                    </SwipeableList>
                    
                </ul>
            </div>
        )
    }

    render_target_item3(item){
        const object = this.state.paybound_keywords[item]
        const upper = object['upper']
        const lower = object['lower']

        const active_end_mint_limit = this.calculate_proportion(this.get_active_mint_limit(3), upper)
        const active_spend_mint_limit = this.calculate_proportion(this.get_active_mint_limit(5), upper)

        const active_end_mint_bottom = this.calculate_proportion(this.get_active_mint_limit(3), lower)
        const active_spend_mint_bottom = this.calculate_proportion(this.get_active_mint_limit(5), lower)

        const details = this.props.app_state.loc['3093ht']/* 'From $ END and % SPEND, to & END and # SPEND' */
        .replace('$',this.format_account_balance_figure(active_end_mint_bottom))
        .replace('%',this.format_account_balance_figure(active_spend_mint_bottom))
        .replace('&',this.format_account_balance_figure(active_end_mint_limit))
        .replace('#',this.format_account_balance_figure(active_spend_mint_limit))
        return(
            <div>
                {this.render_detail_item('3', {'title':item, 'details':details, 'size':'l'})}
            </div>
        )
    }

    when_paybound_keyword_target_clicked(item){
        const clone = structuredClone(this.state.paybound_keywords)
        const object = clone[item]
        const upper = object['upper']
        const lower = object['lower']
        this.setState({
            default_target_upper_pay_bound:upper, 
            default_target_lower_pay_bound:lower, 
            targeted_paybound_keyword: item
        })
        delete clone[item];
        this.setState({paybound_keywords: clone})
    }













    render_certificate_obligations_default_settings_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_certificate_obligations_default_settings_data()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_certificate_obligations_default_settings_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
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
                        {this.render_certificate_obligations_default_settings_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_empty_views(3)}
                    </div>
                </div>
            )
        }
    }

    render_certificate_obligations_default_settings_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093hy']/* 'Default Certificate Ownership Obligations.' */, 'details': this.props.app_state.loc['3093hz']/* 'Configure the default obligations that shall be used on assessed certificates owned by your subscribers.' */, 'size': 'l' })}
                {this.render_detail_item('0')}


                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093ia']/* 'Certificate Value Obligation Proportion' */, 'details': this.props.app_state.loc['3093ib']/* 'Set the default obligation proportion applied on the value of all certificates assessed for your subscribers.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.default_certificate_ownership_obligation), 'details':this.props.app_state.loc['3093ia']/* 'Certificate Value Obligation Proportion' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_default_certificate_ownership_obligation.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>
            </div>
        )
    }

    when_default_certificate_ownership_obligation(number){
        this.setState({default_certificate_ownership_obligation: number})
    }








    render_certificate_obligations_keyword_target_settings_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_certificate_obligations_keyword_target_settings_data()}
                    {this.render_detail_item('0')}
                    {this.render_set_certificate_obligation_keywords()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_certificate_obligations_keyword_target_settings_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_certificate_obligation_keywords()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_certificate_obligations_keyword_target_settings_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_set_certificate_obligation_keywords()}
                    </div>
                </div>
            )
        }
    }

    render_certificate_obligations_keyword_target_settings_data(){
        return(
            <div>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093ic']/* 'Certificate Keyword Target Obligation Settings.' */, 'details': this.props.app_state.loc['3093id']/* 'Configure the keywords you wish to target in the certificates assessed for your subscribers.' */, 'size': 'l' })}
                {this.render_detail_item('0')}


                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bj']/* 'New Targeted Keyword' */, 'details': this.props.app_state.loc['3093bk']/* 'Type a keyword you wish to target with a specified obligation.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                <TextInput font={this.props.app_state.font} height={30} placeholder={this.props.app_state.loc['3093bl']/* 'Keyword...' */} when_text_input_field_changed={this.when_targeted_certificate_keyword_input_field_changed.bind(this)} text={this.state.targeted_certificate_keyword} theme={this.props.theme}/>

                {this.render_detail_item('0')}

                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bm']/* 'The Keyword\'s Obligation.' */, 'details': this.props.app_state.loc['3093bn']/* 'Set the obligation for the specified keyword.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>

                {this.render_detail_item('3', {'title':this.format_proportion(this.state.targeted_certificate_keyword_obligation), 'details':this.props.app_state.loc['3093bm']/* 'The Keyword\'s Obligation.' */, 'size':'l'})}

                <NumberPicker clip_number={this.props.app_state.clip_number} font={this.props.app_state.font} number_limit={bigInt('1e18')} when_number_picker_value_changed={this.when_targeted_certificate_keyword_obligation_proportion.bind(this)} theme={this.props.theme} power_limit={9} decimal_count={16} pick_with_text_area={true} text_area_hint={'1.35%'}/>

                <div style={{ height: 10 }} />
                <div onClick={() => this.add_certificate_keyword_obligation()}>
                    {this.render_detail_item('5', { 'text': this.props.app_state.loc['3093bo']/* 'Add Keyword' */, 'action': '' })}
                </div>
            </div>
        )
    }

    when_targeted_certificate_keyword_input_field_changed(text){
        this.setState({targeted_certificate_keyword: text})
    }

    when_targeted_certificate_keyword_obligation_proportion(number){
        this.setState({targeted_certificate_keyword_obligation: number})
    }

    add_certificate_keyword_obligation(){
        const keyword = this.state.targeted_certificate_keyword.trim().toLowerCase()
        const proportion = this.state.targeted_certificate_keyword_obligation

        if(keyword == ''){
            this.props.notify(this.props.app_state.loc['128']/* 'type something!' */, 1400)
        }
        // else if(this.hasWhiteSpace(keyword)){
        //     this.props.notify(this.props.app_state.loc['129']/* 'enter one word!' */, 1400)
        // }
        // else if(keyword.length > this.props.app_state.tag_size){
        //     this.props.notify(this.props.app_state.loc['3093bp']/* 'That word is too long.' */, 2400)
        // }
        else if(/[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(keyword)){
            this.props.notify(this.props.app_state.loc['162m'], 4400)/* You cant use special characters. */
        }
        else if(proportion > bigInt('51e16')){
            this.props.notify(this.props.app_state.loc['3093br'], 6400)/* 'You cant set a target higher than 51%' */
        }
        else if(proportion == 0){
            this.props.notify(this.props.app_state.loc['3093bs'], 6400)/* 'You cant set a target of 0%' */
        }
        else{
            const clone = structuredClone(this.state.certificate_keywords)
            clone[keyword] = {'proportion': proportion }
            this.setState({certificate_keywords: clone, targeted_certificate_keyword: ''})
        }
    }


    render_set_certificate_obligation_keywords(){
        const items = [].concat(Object.keys(this.state.certificate_keywords))

        if(items.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bu']/* 'Added Keywords' */, 'details': this.props.app_state.loc['3093bv']/* 'When you add an obligation, it will show here.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_empty_views(3)}
                </div>
            )
        }

        return(
            <div style={{}}>
                {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093bu']/* 'Added Keywords' */, 'details': this.props.app_state.loc['3093ie']/* 'All the keywords targeted for the certificates assessed.' */, 'size': 'l' })}
                <div style={{ height:10 }}/>
                <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                    <SwipeableList>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    <SwipeableListItem
                                        swipeLeft={{
                                        content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['3093bt']/* Edit */}</p>,
                                        action: () =>this.when_certificate_keyword_target_clicked(item)
                                        }}>
                                        <div style={{width:'100%', /* 'background-color':this.props.theme['send_receive_ether_background_color'] */}}>
                                            {this.render_target_item4(item)}
                                        </div>
                                    </SwipeableListItem>
                                </div>
                            </li> 
                        ))}
                    </SwipeableList>
                    
                </ul>
            </div>
        )
    }

    render_target_item4(item){
        const object = this.state.certificate_keywords[item]
        const proportion = object['proportion']
        return(
            <div>
                {this.render_detail_item('3', {'title':this.format_proportion(proportion), 'details':item, 'size':'l'})}
            </div>
        )
    }

    when_certificate_keyword_target_clicked(item){
        const clone = structuredClone(this.state.certificate_keywords)
        const object = clone[item]
        const proportion = object['proportion']
        this.setState({targeted_certificate_keyword: item, targeted_certificate_keyword_obligation: proportion})
        delete clone[item];
        this.setState({certificate_keywords: clone})
    }













    render_certificate_obligation_default_value_assessors_ui(){
        var size = this.props.app_state.size
        if(size == 's'){
            return(
                <div>
                    {this.render_certificate_obligation_default_value_assessors_data()}
                    {this.render_detail_item('0')}
                    {this.render_added_assessors()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_certificate_obligation_default_value_assessors_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_added_assessors()}
                    </div>
                </div>
                
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_certificate_obligation_default_value_assessors_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_added_assessors()}
                    </div>
                </div>
            )
        }
    }

    render_certificate_obligation_default_value_assessors_data(){
        return(
            <div>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['3093if']/* 'Certificate Value Assessors.' */, 'details':this.props.app_state.loc['3093ig']/* 'Specify which accounts can assess the value of obligations for your obligation subscribers.' */, 'size':'l'})}
                <div style={{height:10}}/>

                <TextInput font={this.props.app_state.font} height={60} placeholder={this.props.app_state.loc['c311ci']/* Alias or Account ID... */} when_text_input_field_changed={this.when_assessor_id_input_field_changed.bind(this)} text={this.state.assessor_id} theme={this.props.theme}/>
                
                {this.render_detail_item('10', {'text':this.props.app_state.loc['c311cm']/* You can specify multiple accounts at once separated by commas, eg ( E25:1002,E25:1204... ) */, 'textsize':'11px', 'font':this.props.app_state.font})}
                
                {this.load_account_suggestions('assessors')}

                <div style={{height: 10}}/>
                <div style={{'padding': '5px'}} onClick={() => this.when_add_assessors_button_tapped()}>
                    {this.render_detail_item('5', {'text':this.props.app_state.loc['3093ih']/* 'Add Assessor' */, 'action':''})}
                </div>
            </div>
        )
    }

    when_assessor_id_input_field_changed(text){
        this.setState({assessor_id: text})
    }

    async when_add_assessors_button_tapped(){
        const typed_text = this.state.assessor_id.trim()
        if(typed_text.includes(',')){
            this.add_multiple_assessors(typed_text)
            return;
        }
        const participant_id = await this.get_typed_alias_id(typed_text)
        const participant_e5 = isNaN(typed_text) ? await this.get_alias_e5(typed_text) : this.state.e5
        const final_value = participant_e5+':'+participant_id
        const participants_clone = this.state.value_assessor_accounts.slice()
        if(typed_text == ''){
            this.props.notify(this.props.app_state.loc['c311cs']/* Type something */, 3600)
        }
        else if(isNaN(participant_id) || parseInt(participant_id) < 1000 || participant_id == ''){
            this.props.notify(this.props.app_state.loc['c311i']/* That account is invalid. */, 3600)
        }
        else if(participants_clone.includes(final_value)){
            this.props.notify(this.props.app_state.loc['c311j']/* 'Youve already added that account.' */, 4600)
        }
        else{
            participants_clone.push(final_value)
            this.setState({value_assessor_accounts: participants_clone, assessor_id:''});
        }
    }

    async get_typed_alias_id(alias){
        if(!isNaN(alias)){
            return alias
        }
        await this.props.get_account_id_from_alias(alias)
        var obj = this.get_all_sorted_objects_mappings(this.props.app_state.alias_owners)
        var id = (obj[alias] == null ? alias : obj[alias])
        return id
    }

    async get_alias_e5(recipient){
        await this.props.get_account_id_from_alias(recipient)
        var e5s = this.props.app_state.e5s['data']
        var recipients_e5 = this.props.app_state.selected_e5
        for (let i = 0; i < e5s.length; i++) {
            var e5 = e5s[i]
            if(this.props.app_state.alias_owners[e5] != null){
                var id = this.props.app_state.alias_owners[e5][recipient]
                if(id != null && !isNaN(id)){
                    recipients_e5 = e5
                }
            }
        }
        return recipients_e5
    }

    get_data(item){
        var obj = item.split(':')
        return { e5: obj[0], id: obj[1]}
    }

    add_multiple_assessors(data){
        var entities = data.split(',')
        var final_obj = []
        var account_entries = 0
        var participants_clone = this.state.value_assessor_accounts.slice()
        entities.forEach(account_data => {
            if(account_data != null && account_data != ''){
                var data_point_array = account_data.split(':')
                var e5 = ''
                var account = ''
                if(data_point_array.length == 2){
                    e5 = data_point_array[0].trim().replace(/[^\p{L}\p{N} ]/gu, '')
                    account = data_point_array[1].trim().replace(/[^\p{L}\p{N} ]/gu, '')
                }
                else if(data_point_array.length == 1){
                    e5 = this.state.e5
                    account = data_point_array[0].trim().replace(/[^\p{L}\p{N} ]/gu, '')
                }
                if(e5 != '' && account != ''){
                    if(this.props.app_state.e5s['data'].includes(e5) && this.props.app_state.e5s[e5].active == true){
                        if(!isNaN(account) && parseInt(account) < 10**16){
                            var final_value = e5+':'+parseInt(account)
                            if(!participants_clone.includes(final_value) && !final_obj.includes(final_value)){
                                final_obj.push(final_value)
                                account_entries++
                            }
                        }
                    }
                }
            }
        });
        if(account_entries == 0){
            this.props.notify(this.props.app_state.loc['c311cn']/* 'No accounts added.' */, 1200)
        }else{
            participants_clone = participants_clone.concat(final_obj)
            this.setState({value_assessor_accounts: participants_clone, assessor_id:''});
            this.props.notify(this.props.app_state.loc['c311co']/* '$ accounts added.' */.replace('$', account_entries), 1200)
        }
    }

    render_added_assessors(){
        var items = [].concat(this.state.value_assessor_accounts)
        if(items.length == 0){
            items = [0,3,0]
            return(
                <div style={{}}>
                    {this.render_detail_item('3', { 'title': this.props.app_state.loc['3093ii']/* 'Added Assessor Accounts.' */, 'details': this.props.app_state.loc['3093ij']/* 'When you add an assessor account, it will show here.' */, 'size': 'l' })}
                    <div style={{ height:10 }}/>
                    {this.render_empty_views(3)}
                </div>
            )
        }else{
            return(
                <div style={{}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        {items.map((item, index) => (
                            <SwipeableList>
                                <SwipeableListItem
                                    swipeLeft={{
                                    content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['2751']/* Delete */}</p>,
                                    action: () =>this.when_added_assessor_tapped(item, index)
                                    }}>
                                    <div style={{width:'100%', /* 'background-color':this.props.theme['send_receive_ether_background_color'] */}}>
                                        <li style={{'padding': '3px'}}>
                                        {this.render_detail_item('3', {'title':' • '+this.get_data(item).id, 'details':this.get_senders_name(item), 'size':'l', 'title_image':this.props.app_state.e5s[this.get_data(item).e5].e5_img})}
                                        </li>
                                    </div>
                                </SwipeableListItem>
                            </SwipeableList>
                            
                        ))}
                    </ul>
                </div>
            )
        }
    }

    get_senders_name(item){
        var data_item = this.get_data(item)
        var sender = data_item.id
        var e5 = data_item.e5
        if(sender == this.props.app_state.user_account_id[e5]){
            return this.props.app_state.loc['1694']/* 'You' */
        }else{
            var obj = this.props.app_state.alias_bucket[e5]
            var alias = (obj[sender] == null ? this.props.app_state.loc['c311m']/* 'Account' */ : obj[sender])
            return alias
        }
    }

    when_added_assessor_tapped(item, index){
        var cloned_array = this.state.value_assessor_accounts.slice()
        if (index > -1) { // only splice array when item is found
            cloned_array.splice(index, 1); // 2nd parameter means remove one item only
        }
        this.setState({value_assessor_accounts: cloned_array})
    }

















    load_account_suggestions(target_type){
        var items = [].concat(this.get_suggested_accounts(target_type))
        return(
            <div style={{'margin':'0px 0px 0px 5px','padding': '5px 0px 7px 0px', width: '97%', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 5px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '13px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '5px 5px 5px 5px', '-ms-overflow-style': 'none'}} onClick={() => this.when_suggestion_clicked(item, index, target_type)}>
                            {this.render_detail_item('3', item['label'])}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    get_suggested_accounts(target_type){
        var me = this.props.app_state.user_account_id[this.state.e5]
        if(me == null || me == 1){
            return this.get_account_suggestions(target_type)
        }
        return[
            {'id':me, 'label':{'title':this.props.app_state.loc['c311l']/* My Account. */, 'details':this.props.app_state.loc['c311m']/* 'Account' */, 'size':'s'}},
        ].concat(this.get_account_suggestions(target_type))
    }

    get_account_suggestions(target_type){
        var contacts = this.props.app_state.contacts[this.props.app_state.selected_e5]
        if(contacts == null) contacts = [];
        var return_array = []

        if(target_type == 'participants'){
            contacts.forEach(contact => {
                if(contact['id'].toString().includes(this.state.value_assessor_accounts)){
                    return_array.push({'id':contact['id'],'label':{'title':contact['id'], 'details':this.get_contact_alias(contact), 'size':'s'}})
                }
            });
            return_array = this.filter_and_add_other_accounts(this.state.value_assessor_accounts, return_array)
        }
        
        return return_array;
    }

    filter_and_add_other_accounts(typed_name, return_array){
        if(typed_name.length < 3){
            return return_array
        }
        const added_aliases = []
        return_array.forEach(item => {
            added_aliases.push(item['label']['details'])
        });

        return return_array.concat(this.get_all_aliases(added_aliases, typed_name))
    }

    get_all_aliases(added_aliases, typed_name){
        const aliases = []
        // const e5s = Object.keys(this.props.app_state.alias_bucket)
        // e5s.forEach(e5 => {
        //     const accounts = Object.keys(this.props.app_state.alias_bucket[e5])
        //     accounts.forEach(account_id => {
        //         const alias = this.props.app_state.alias_bucket[e5][account_id]
        //         if(!added_aliases.includes(alias) && alias.startsWith(typed_name.toLowerCase())){
        //             aliases.push({'id':account_id,'label':{'title':account_id, 'details':alias, 'size':'s'}})
        //         }
        //     });
        // });
        const e5 = this.state.e5
        if(this.props.app_state.alias_bucket[e5] == null) return []
        const accounts = Object.keys(this.props.app_state.alias_bucket[e5])
        accounts.forEach(account_id => {
            const alias = this.props.app_state.alias_bucket[e5][account_id]
            if(!added_aliases.includes(alias) && alias.startsWith(typed_name.toLowerCase())){
                aliases.push({'id':account_id,'label':{'title':account_id, 'details':alias, 'size':'s'}})
            }
        });

        return aliases
    }

    get_contact_alias(contact){
        var obj = this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)
        return (obj[contact['id']] == null ? ((contact['address'].toString()).substring(0, 9) + "...") : obj[contact['id']])
    }

    when_suggestion_clicked(item, pos, target_type){
        if(target_type == 'assessors'){
            this.setState({assessor_id: item['id']})
        }
    }
















    finish(){
        if(
            this.state.default_job_contractor_income_obligation > bigInt('51e16') ||
            this.state.default_enter_contract_obligation > bigInt('51e16') ||
            this.state.default_purchase_contract_credits_obligation > bigInt('51e16') ||
            this.state.default_spend_contract_obligation > bigInt('51e16') ||
            this.state.default_proposal_bounty_obligation > bigInt('51e16') ||
            this.state.default_storage_purchase_renewal_obligation > bigInt('51e16') ||
            this.state.default_subscription_purchase_obligation > bigInt('51e16') ||

            this.state.default_award_payment_obligation > bigInt('51e16') ||
            this.state.default_direct_purchase_obligation > bigInt('51e16') ||
            this.state.default_fulfilled_bags_obligation > bigInt('51e16') ||
            this.state.default_audiopost_purchase_obligation > bigInt('51e16') ||
            this.state.default_videopost_purchase_obligation > bigInt('51e16') ||
            this.state.default_creator_group_payout_obligation > bigInt('51e16') ||

            this.state.default_direct_transfer_obligation > bigInt('51e16') ||
            this.state.default_iTransfer_obligation > bigInt('51e16') ||
            this.state.default_bill_payment_obligation > bigInt('51e16') ||
            this.state.default_certificate_transfer_obligation > bigInt('51e16') ||
            this.state.default_token_remarket_obligation > bigInt('51e16') ||
            this.state.default_royalty_payout_obligation > bigInt('51e16') ||
            this.state.default_liquidity_deposit_withdraw_obligation > bigInt('51e16') ||
            // this.state.default_trust_fee_obligation > bigInt('51e16')
            this.state.default_certificate_acquisition_obligation > bigInt('51e16') ||
            this.state.default_token_acquisition_obligation > bigInt('51e16') ||
            this.state.default_coupon_payment_obligation > bigInt('51e16') ||
            this.state.default_certificate_ownership_obligation > bigInt('51e16')
        ){
            this.props.notify(this.props.app_state.loc['3093br'], 6400)/* 'You cant set a target higher than 51%' */
        }
        else if(
            this.state.default_job_contractor_income_obligation == 0 ||
            this.state.default_enter_contract_obligation == 0 ||
            this.state.default_purchase_contract_credits_obligation == 0 ||
            this.state.default_spend_contract_obligation == 0 ||
            this.state.default_proposal_bounty_obligation == 0 ||
            this.state.default_storage_purchase_renewal_obligation == 0 ||
            this.state.default_subscription_purchase_obligation == 0 ||

            this.state.default_award_payment_obligation == 0 ||
            this.state.default_direct_purchase_obligation == 0 ||
            this.state.default_fulfilled_bags_obligation == 0 ||
            this.state.default_audiopost_purchase_obligation == 0 ||
            this.state.default_videopost_purchase_obligation == 0 ||
            this.state.default_creator_group_payout_obligation == 0 ||

            this.state.default_direct_transfer_obligation == 0 ||
            this.state.default_iTransfer_obligation == 0 ||
            this.state.default_bill_payment_obligation == 0 ||
            this.state.default_token_acquisition_obligation == 0 ||
            this.state.default_token_remarket_obligation == 0 ||
            this.state.default_royalty_payout_obligation == 0 ||
            this.state.default_liquidity_deposit_withdraw_obligation == 0 ||
            // this.state.default_trust_fee_obligation == 0
            this.state.default_certificate_transfer_obligation == 0 ||
            this.state.default_certificate_acquisition_obligation == 0 ||
            this.state.default_coupon_payment_obligation == 0 || 
            this.state.default_certificate_ownership_obligation == 0 
        ){
            this.props.notify(this.props.app_state.loc['3093bs'], 6400)/* 'You cant set a target of 0%' */
        }
        else if(this.state.default_keyword_combination == 0 || this.state.default_keyword_combination > 5){
            this.props.notify(this.props.app_state.loc['3093ee'], 9400)/* 'You cant set a keyword combination of 0 or more than 5.' */
        }
        else if(this.check_if_configure_obligations_already_exists()){
            this.props.notify(this.props.app_state.loc['3093ef']/* 'You cant configure obligations for a given contract twice in one run.' */, 9500)
        }
        else if(this.state.default_lower_pay_bound > this.state.default_upper_pay_bound){
            this.props.notify(this.props.app_state.loc['3093hv'], 6400)/* 'The lower bounds cannot be higher than the upper bounds.' */
        }
        else{
            this.props.add_configure_obligations_transaction_to_stack(this.state)
            this.props.notify(this.props.app_state.loc['18'], 1700);
            this.setState({default_keyword_combination: 0})
        }
    }

    check_if_configure_obligations_already_exists(){
        const stack_transactions = this.props.app_state.stack_items
        for(var i=0; i<stack_transactions.length; i++){
            if(stack_transactions[i].type == this.props.app_state.loc['3093']/* 'configure-obligations' */ && stack_transactions[i].contract['e5_id'] == this.state.contract['e5_id'] && stack_transactions[i].id != this.state.id){
                return true
            }
        }
        return false
    }










    render_empty_object(){
        var background_color = this.props.theme['card_background_color']
        return(
                <div style={{height:160, width:'100%', 'background-color': background_color, 'border-radius': '15px','padding':'10px 0px 0px 10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                    <div style={{'margin':'10px 20px 0px 0px'}}>
                        <img src={this.props.app_state.theme['letter']} style={{height:60 ,width:'auto'}} />
                        <p style={{'display': 'flex', 'align-items':'center','justify-content':'center', 'padding':'5px 0px 0px 7px', 'color': 'gray'}}></p>
                    </div>
                </div>
            );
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

    get_all_sorted_objects(object){
        var all_objects = []
        for(var i=0; i<this.props.app_state.e5s['data'].length; i++){
            var e5 = this.props.app_state.e5s['data'][i]
            var e5_objects = object[e5]
            if(e5_objects != null){
                all_objects = all_objects.concat(e5_objects)
            }
        }

        return this.sortByAttributeDescending(all_objects, 'timestamp')
    }

    sortByAttributeDescending(array, attribute) {
        return array.sort((a, b) => {
            if (a[attribute] < b[attribute]) {
            return 1;
            }
            if (a[attribute] > b[attribute]) {
            return -1;
            }
            return 0;
        });
    }
  
    get_selected_item(object, option){
        var selected_item = object[option][2][0]
        var picked_item = object[option][1][selected_item];
        return picked_item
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
                                    <img alt="" src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    /* renders the specific element in the post or detail object */
    render_detail_item(item_id, object_data){
        var uploaded_data = {}
        if(item_id == '8' || item_id == '7' || item_id == '8'|| item_id == '9' || item_id == '11' || item_id == '12' || item_id == '2')uploaded_data = this.props.app_state.uploaded_data
        return(
            <div>
                <ViewGroups token_name_thumbnail_directory={this.props.app_state?.token_name_thumbnail_directory} e5s={this.props.app_state?.e5s} show_view_iframe_link_bottomsheet={this.props.show_view_iframe_link_bottomsheet.bind(this)} uploaded_data={uploaded_data} graph_type={this.props.app_state.graph_type} font={this.props.app_state.font} item_id={item_id} object_data={object_data} theme={this.props.theme} width={this.props.app_state.width} 
                when_city_selected={this.when_city_selected.bind(this)}
                />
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

    get_number_width(number){
        if(number == null) return '0%'
        var last_two_digits = number.toString().slice(0, 1)+'0';
        if(number > 10){
            last_two_digits = number.toString().slice(0, 2);
        }
        return last_two_digits+'%'
    }
}




export default ConfigureObligationsPage;