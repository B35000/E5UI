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

// import Letter from './../assets/letter.png'; 
import EndImg from './../assets/end_token_icon.png';
import SpendImg from './../assets/spend_token_icon.png';
import E35EndImg from './../assets/e35_end_token.png';
import E35SpendImg from './../assets/e35_spend_token.png';

import { ViewPager, Frame, Track, View } from 'react-view-pager'
import { Virtuoso } from "react-virtuoso";
import { motion, AnimatePresence } from "framer-motion";
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

var bigInt = require("big-integer");

function bgN(number, power) {
  return bigInt((number+"e"+power)).toString();
}

function number_with_commas(x) {
    if(x == null) x = '';
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

class SpendDetailSection extends Component {
    
    state = {
        selected: 0, navigate_view_spend_list_detail_tags_object: this.get_navigate_view_spend_list_detail_tags(), block_limit_chart_tags_object: this.block_limit_chart_tags_object(), total_supply_chart_tags_object: this.total_supply_chart_tags_object(), trading_volume_chart_tags_object: this.trading_volume_chart_tags_object(),
        mint_limit_chart_tags_object: this.block_limit_chart_tags_object(), selected_exchange_item:{}, mint_buy_traffic_chart_tags_object:this.total_supply_chart_tags_object()
    };

    componentDidMount() {
        this.interval = setInterval(() => this.check_for_new_responses_and_messages(), this.props.app_state.details_section_syncy_time);
    }

    componentWillUnmount() {
        clearInterval(this.interval);
    }

    check_for_new_responses_and_messages() {
        if (this.props.selected_spend_item != null) {
            var object = this.get_item_in_array(this.get_exchange_tokens(5), this.props.selected_spend_item)
            if(object == null) return;
            this.props.get_exchange_event_data(object['id'], object['e5'])
            this.props.get_moderator_event_data(object['id'], object['e5'])
        }
    }

    get_navigate_view_spend_list_detail_tags(){
        var obj = {
          'i':{
              active:'e', 
          },
          'e':[
              ['xor','',0], ['e',this.props.app_state.loc['2118']/* 'details' */,'e.'+this.props.app_state.loc['2119']/* 'e.events' */, 'e.'+this.props.app_state.loc['2120']/* 'e.moderator-events' */, this.props.app_state.loc['2642dc']/* 'operation-certificates 📜' */],[1]
          ],
        }

        obj[this.props.app_state.loc['2119']/* events */] = [
            ['xor', 'e', 1], [this.props.app_state.loc['2119']/* 'events' */, this.props.app_state.loc['2121']/* 'transfers' */, this.props.app_state.loc['2338']/* 'exchange-transfers' */, this.props.app_state.loc['2339']/* 'updated-balances' */, this.props.app_state.loc['2559']/* 'updated-proportion-ratios' */, this.props.app_state.loc['2341']/* 'modify-exchange' */,this.props.app_state.loc['2342']/* 'freeze-unfreeze' */], [1], [1]
        ]
        obj[this.props.app_state.loc['2120']/* moderator-events */] = [
            ['xor', 'e', 1], [this.props.app_state.loc['2120']/* 'moderator-events' */, this.props.app_state.loc['2066']/* 'modify-moderators' */, this.props.app_state.loc['2067']/* 'interactable-checkers' */, this.props.app_state.loc['2068']/* 'interactable-accounts' */, this.props.app_state.loc['2069']/* 'block-accounts' */], [1], [1]
        ]

        return obj
    }

    block_limit_chart_tags_object(){
        return{
            'i':{
                active:'e', 
            },
            'e':[
                ['xor','',0], ['e','1h','24h', '7d', '30d', '6mo', this.props.app_state.loc['1416']/* 'all-time' */], [6]
            ],
        };
    }

    total_supply_chart_tags_object(){
        return{
            'i':{
                active:'e', 
            },
            'e':[
                ['xor','',0], ['e','1h','24h', '7d', '30d', '6mo', this.props.app_state.loc['1416']/* 'all-time' */], [6]
            ],
        };
    }

    trading_volume_chart_tags_object(){
        var obj = {
            'i':{
                active:'e', 
            },
            'e':[
                ['xor','',0], ['e','e.'+this.props.app_state.loc['2447u']/* 'filter-time' */,'e.'+this.props.app_state.loc['2447v']/* 'chart-type' */], [0]
            ],
            'filter-time':[
                ['xor','',0], [this.props.app_state.loc['2447u']/* 'filter-time' */,'1h','24h', '7d', '30d', '6mo', this.props.app_state.loc['1416']/* 'all-time' */], [6]
            ],
            'chart-type':[
                ['xor','',0], [this.props.app_state.loc['2447v']/* 'chart-type' */,this.props.app_state.loc['2447w']/* 'linear' */,this.props.app_state.loc['2447x']/* 'logarithmic' */], [1]
            ],
        };

        obj[this.props.app_state.loc['2447u']/* 'filter-time' */] = [
            ['xor','',0], [this.props.app_state.loc['2447u']/* 'filter-time' */,'1h','24h', '7d', '30d', '6mo', this.props.app_state.loc['1416']/* 'all-time' */], [6]
        ]

        obj[this.props.app_state.loc['2447v']/* 'chart-type' */] = [
            ['xor','',0], [this.props.app_state.loc['2447v']/* 'chart-type' */, this.props.app_state.loc['2447w']/* 'linear' */,this.props.app_state.loc['2447x']/* 'logarithmic' */], [1]
        ]

        return obj
    }

    render(){
        return(
        <div>{this.render_spends_list_detail()}</div>
        )
    }



    render_spends_list_detail(){
        if(this.props.selected_spend_item == null){
            return(
                <div>
                    {this.render_empty_detail_object()}
                </div>
            )
        }else{
            return(
                <div>
                    {this.render_spend_details_section()}
                    <div style={{ width:'100%','padding':'0px 0px 0px 0px','margin':'0px 0px 20px 0px'}}>
                        <Tags ref={c => this.bottom_tags = c} font={this.props.app_state.font} page_tags_object={this.state.navigate_view_spend_list_detail_tags_object} tag_size={'l'} when_tags_updated={this.when_navigate_view_spend_list_detail_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    </div>
                </div>
            )
        }
    }

    async when_navigate_view_spend_list_detail_tags_object_updated(tag_group){
        this.setState({navigate_view_spend_list_detail_tags_object: tag_group})
        const selected_item = this.get_selected_item(tag_group, 'e')

        if(this.load_history == null){
            this.load_history = {'op_certificates':{}, 'events':{}, 'moderators':{}}
        }

        if(selected_item == this.props.app_state.loc['2642dc']/* 'operation-certificates 📜' */){
            const object = this.get_item_in_array(this.get_exchange_tokens(5), this.props.selected_spend_item)
            if(object == null) return;

            if(this.load_history['op_certificates'][object['e5_id']] != null && Date.now() - this.load_history['op_certificates'][object['e5_id']] < (1000*60)) return;
            this.load_history['op_certificates'][object['e5_id']] = Date.now()

            await this.props.get_objects_showcased_certificates(object)
        }

        if(tag_group['i'].active == this.props.app_state.loc['2119']/* 'events' */){
            const object = this.get_item_in_array(this.get_exchange_tokens(5), this.props.selected_spend_item)
            if(object == null) return;

            if(this.load_history['events'][object['e5_id']] != null && Date.now() - this.load_history['events'][object['e5_id']] < (1000*60)) return;
            this.load_history['events'][object['e5_id']] = Date.now()

            await this.props.get_exchange_event_data(object['id'], object['e5'])
        }
        else if(tag_group['i'].active == this.props.app_state.loc['2120']/* moderator-events */){
            const object = this.get_item_in_array(this.get_exchange_tokens(5), this.props.selected_spend_item)
            if(object == null) return;

            if(this.load_history['moderators'][object['e5_id']] != null && Date.now() - this.load_history['moderators'][object['e5_id']] < (1000*60)) return;
            this.load_history['moderators'][object['e5_id']] = Date.now()

            await this.props.get_moderator_event_data(object['id'], object['e5'])
        }
    }

    get_item_in_array(object_array, id){
        var object = object_array.find(x => x['e5_id'] === id);
        return object
    }

    render_empty_detail_object(){
        var background_color = this.props.theme['card_background_color']
        var he = this.props.height - 70
        return(
            <div>
                <div style={{height:he, 'background-color': 'transparent', 'border-radius': '15px','padding':'10px 5px 5px 10px','display': 'flex', 'align-items':'center','justify-content':'center','margin':'0px 0px 10px 0px'}}>
                    <img alt="" src={this.props.app_state.theme['letter']} style={{height:70 ,width:'auto'}} />
                </div>
            </div>
        )
    }

    render_spend_details_section(show_viewpager=true, stack_page_tags_object_to_use=this.state.navigate_view_spend_list_detail_tags_object){
        var selected_item = this.get_selected_item(stack_page_tags_object_to_use, stack_page_tags_object_to_use['i'].active)
        var selected_object = this.get_item_in_array(this.get_exchange_tokens(5), this.props.selected_spend_item)
        if(selected_object == null || (selected_object['ipfs'] == null && selected_object['id'] != 5)){
            return(
                <div>
                    {this.render_empty_detail_object()}
                </div>
            )
        }

        if(this.props.app_state.created_object_full[selected_object['e5_id']] != null){
            Object.assign(selected_object, this.props.app_state.created_object_full[selected_object['e5_id']])
        }

        // if(this.props.screensize != 'l' && show_viewpager == true){
        //     return this.render_post_list_group_if_touch_screen(selected_object)
        // }
        
        if(selected_item ==this.props.app_state.loc['2118']/* 'details' */ || selected_item == 'e'){
            return(
                <div key={selected_item}>
                    {this.render_spend_main_details_section(selected_object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2121']/* 'transfers' */){
            return(
                <div key={selected_item}>
                    {this.render_transfer_logs(selected_object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2559']/* 'updated-proportion-ratios' */){
            return(
                <div key={selected_item}>
                    {this.render_updated_proportion_ratio_logs(selected_object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2341']/* 'modify-exchange' */){
            return(
                <div key={selected_item}>
                    {this.render_modify_exchange_logs(selected_object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2338']/* 'exchange-transfers' */){
            return(
                <div key={selected_item}>
                    {this.render_exchange_transfers_logs(selected_object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2339']/* 'updated-balances' */){
            return(
                <div key={selected_item}>
                    {this.render_update_balance_logs(selected_object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2342']/* 'freeze-unfreeze' */){
            return(
                <div key={selected_item}>
                    {this.render_freeze_unfreeze_logs(selected_object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2066']/* 'modify-moderators' */){
            return(
                <div key={selected_item}>
                    {this.render_modify_moderator_logs(selected_object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2067']/* 'interactable-checkers' */){
            return(
                <div key={selected_item}>
                    {this.render_interactable_checker_logs(selected_object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2068']/* 'interactable-accounts' */){
            return(
                <div key={selected_item}>
                    {this.render_interactable_accounts_logs(selected_object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2069']/* 'block-accounts' */){
            return(
                <div key={selected_item}>
                    {this.render_blocked_accounts_logs(selected_object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2642dc']/* 'operation-certificates 📜' */){
            return this.render_object_certificates_section(selected_object)
        }
    }

    render_post_list_group_if_touch_screen(object){
        //['xor','',0], ['e',this.props.app_state.loc['2118']/* 'details' */,'e.'+this.props.app_state.loc['2119']/* 'e.events' */, 'e.'+this.props.app_state.loc['2120']/* 'e.moderator-events' */],[1]
        var pos = this.state.navigate_view_spend_list_detail_tags_object['e'][2][0] - 1
        if(this.state.navigate_view_spend_list_detail_tags_object['i'].active == this.props.app_state.loc['2119']/* 'e.events' */){
            pos = 1
        }
        else if(this.state.navigate_view_spend_list_detail_tags_object['i'].active == this.props.app_state.loc['2120']/* 'e.moderator-events' */){
            pos = 2
        }
        const handle_change = (value, return_tag_object=false) => {
            if(return_tag_object == true && this.bottom_tags == null){
                return structuredClone(this.state.navigate_view_spend_list_detail_tags_object);
            }
            const tag_name = this.state.navigate_view_spend_list_detail_tags_object['e'][1][value+1]
            const current_tag_group = this.state.navigate_view_spend_list_detail_tags_object['i'].active 
            const first_tag = this.state.navigate_view_spend_list_detail_tags_object[current_tag_group][1][0]
            
            const clone = structuredClone(this.state.navigate_view_spend_list_detail_tags_object)
            const tag_object_clone = this.bottom_tags.when_tag_button_clicked(0, first_tag, true, clone)
            const tag_object_clone2 = this.bottom_tags.when_tag_button_clicked(value+1, tag_name, true, tag_object_clone)
            if(return_tag_object == true){
                return tag_object_clone2;
            }
            var me = this;
            setTimeout(function() {
                me.setState({navigate_view_spend_list_detail_tags_object: tag_object_clone2})
            }, (1 * 200));
        }
        return(
            <div>
                <ViewPager tag="main">
                    <Frame className="frame">
                        <Track ref={c => this.track = c} viewsToShow={1} currentView={pos} onViewChange={(e) => handle_change(parseInt(e))} className="track">
                            <View className="view">
                                <div>
                                    {this.render_spend_main_details_section(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_spend_details_section(false, handle_change(1, true))}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_spend_details_section(false, handle_change(2, true))}
                                </div>
                            </View>
                            
                        </Track>
                    </Frame>
                </ViewPager>
            </div>
        )
        
    }

    get_exchange_tokens(exchange_type){
        return this.props.get_exchange_tokens(exchange_type, '')
    }

    get_senders_name(sender, object){
        // var object = this.get_mail_items()[this.props.selected_mail_item];
        if(sender == this.props.app_state.user_account_id[object['e5']]){
            return this.props.app_state.loc['1694']/* 'You' */
        }else{
            var alias = (this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender] == null ? sender : this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender])
            return alias
        }
    }




    render_line_loader_if_loading(){
        const styles = {
             skeletonBox: {
                display: 'block',
                width: '100%',
                height: '6px',
                borderRadius: '3px',
                lineHeight: '0',
                margin: 0,
            },
        };
        return(
            <AnimatePresence initial={true}>
                <motion.div key={'line_loader'} initial={{ opacity: 0, scale:0.95 }} animate={{ opacity: 1, scale:1 }} exit={{ opacity: 0, scale:0.95 }} transition={{ duration: 0.3 }}
                style={{height:'6px', 'margin':'0px 15px 3px 15px', overflow: 'hidden', borderRadius: '3px',}}>
                    <SkeletonTheme borderRadius={'3px'} baseColor={this.props.theme['loading_base_color']} highlightColor={this.props.theme['loading_highlight_color']}>
                        <Skeleton style={styles.skeletonBox}/>
                    </SkeletonTheme>
                </motion.div>
            </AnimatePresence>
        )
    }

    render_spend_main_details_section(selected_object){
        var background_color = this.props.theme['card_background_color']
        var he = this.props.height-60
        var size = this.props.screensize

        // var selected_item = this.props.selected_spend_item
        // var selected_object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        var item = this.get_spend_data(selected_object);
        var symbol = selected_object['ipfs'] == null ? this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[selected_object['id']] : selected_object['ipfs'].entered_symbol_text
        var author = selected_object['event'] != null ? this.get_senders_name(selected_object['event'].returnValues.p3, selected_object) :this.props.app_state.loc['1591']/* 'Unknown' */
        return(
            <div style={{'background-color': background_color, 'border-radius': '15px','margin':'5px 10px 5px 10px', 'padding':'0px 15px 0px 15px'}}>
                <div style={{'overflow-y': 'auto', 'overflow-x': 'hidden', height: he,padding:'0px 0px 0px 0px'}}>
                    <Virtuoso
                        style={{ height: he }}
                        totalCount={65}
                        itemContent={(index) => {
                            return (
                                <div>
                                    {index == 0 && (
                                        <div onClick={() => this.when_banner_clicked(selected_object)}>
                                            {this.render_detail_item('7', item['banner-icon'])}
                                        </div>
                                    )}
                                    {index == 0 && selected_object['hidden'] == true && (
                                        <div>
                                            <div style={{ height: 10 }} />
                                            {this.render_line_loader_if_loading()}
                                            
                                        </div>
                                    )}
                                    {index == 1 && this.render_detail_item('1', item['tags'])}
                                    
                                    {index == 2 && (
                                        <div>
                                            <div style={{height: 10}}/>
                                            {this.render_object_views(selected_object)}
                                            <div>
                                                {this.render_detail_item('3', item['token_name'])}
                                                <div style={{height:10}}/>
                                                {this.render_detail_item('3', item['token_symbol'])}
                                                <div style={{height:10}}/>
                                            </div>
                                            <div onClick={() => this.copy_id_to_clipboard(selected_object)}>
                                                {this.render_detail_item('3', item['token_id'])}
                                            </div>
                                        </div>
                                    )}
                                    

                                    {index == 3 && (
                                        <div>
                                        <div style={{height:10}}/>
                                            <div onClick={() => this.add_to_contacts2(selected_object)}>
                                                {this.render_detail_item('3', {'title':''+author, 'details':this.props.app_state.loc['2070']/* 'Author' */, 'size':'l'})}
                                            </div>
                                        </div>
                                    )}
                                    
                                    


                                    {index == 4 && selected_object['hidden'] == true && (
                                        <div>
                                            <div style={{ height: 10 }} />
                                            {this.render_detail_item('4', {'text':this.props.app_state.loc['2602g'] /* 'Loading the exchanges metadata...' */, 'textsize':'13px', 'font':this.props.app_state.font})}
                                        </div>
                                    )}


                                    {index == 5 && (<div style={{height:10}}/>)}
                                    {index == 5 && this.show_moderator_note_if_any(selected_object)}
                                    {/* {this.render_post_state(selected_object)} */}
                                    {index == 6 && this.render_token_type(selected_object)}
                                    {index == 7 && this.render_object_age(selected_object, item)}
                                    {index == 8 && this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['570']/* 'Access Rights' */, 'title':this.get_access_rights_status(selected_object['access_rights_enabled'])})}
                                    {index == 9 && this.render_detail_item('0')}

                                    {index == 10 && this.render_detail_item('3', item['token_type'])}
                                    {index == 10 && (<div style={{height:10}}/>)}
                                    {index == 11 && this.render_detail_item('3', item['unlocked_supply'])}
                                    {index == 11 && (<div style={{height:10}}/>)}
                                    {index == 12 && this.render_detail_item('3', item['unlocked_liquidity'])}
                                    {index == 12 && (<div style={{height:10}}/>)}
                                    {index == 13 && this.render_detail_item('3', item['fully_custom'])}

                                    {index == 14 && this.render_detail_item('0')}

                                    {index == 15 && (
                                        <div>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['buy_limit']['title'], 'number':item['buy_limit']['n'], 'relativepower':item['buy_limit']['relativepower']})}>
                                                {this.render_detail_item('2', item['buy_limit'])}
                                            </div>
                                        </div>
                                    )}
                                    

                                    {index == 16 && (
                                        <div>
                                            <div style={{height:10}}/>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['sell_limit']['title'], 'number':item['sell_limit']['n'], 'relativepower':item['sell_limit']['relativepower']})}>
                                                {this.render_detail_item('2', item['sell_limit'])}
                                            </div>
                                        </div>
                                    )}
                                    

                                    {index == 17 && (
                                        <div>
                                            <div style={{height:10}}/>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['exchanges_liquidity']['title'], 'number':item['exchanges_liquidity']['n'], 'relativepower':item['exchanges_liquidity']['relativepower']})}>
                                                {this.render_detail_item('2', item['exchanges_liquidity'])}
                                            </div>
                                        </div>
                                    )}
                                    

                                    {index == 18 && this.show_total_supply_chart(item, selected_object, symbol)}
                                    
                                    {index == 19 && this.render_detail_item('0')}
                                    {index == 20 && this.show_transaction_count_chart(selected_object, symbol)}

                                    {/* {index == 20 && this.show_mint_buy_traffic_chart(selected_object, symbol)} */}
                                    
                                    {/* {index == 21 && (<div style={{height:10}}/>)} */}
                                    {index == 21 && this.render_detail_item('3', item['minimum_transactions_between_swap'])}
                                    {index == 22 && (<div style={{height:10}}/>)}
                                    {index == 22 && this.render_detail_item('3', item['minimum_blocks_between_swap'])}
                                    {index == 23 && (<div style={{height:10}}/>)}
                                    {index == 23 && this.render_detail_item('3', item['minimum_time_between_swap'])}
                                    {index == 24 && (<div style={{height:10}}/>)}
                                    {index == 24 && this.render_detail_item('3', item['minimum_entered_contracts_between_swap'])}
                                    {index == 25 && (<div style={{height:10}}/>)}
                                    {index == 25 && this.render_detail_item('3', item['minimum_transactions_for_first_buy'])}
                                    {index == 26 && (<div style={{height:10}}/>)}
                                    {index == 26 && this.render_detail_item('3', item['minimum_entered_contracts_for_first_buy'])}

                                    {index == 26 &&this.render_detail_item('0')}

                                    {index == 27 && this.render_detail_item('3', item['trust_fee_proportion'])}
                                    {index == 27 && (<div style={{height:10}}/>)}
                                    {index == 28 && this.render_detail_item('3', item['exchange_authority'])}
                                    {index == 28 && (<div style={{height:10}}/>)}
                                    {index == 29 && this.render_detail_item('3', item['trust_fee_target'])}
                                    

                                    {index == 30 && this.render_revoke_author_privelages_event(selected_object)}

                                    {index == 31 && this.render_detail_item('0')}

                                    {index == 32 && (
                                        <div>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['wallet_dominance']['title'], 'number':item['wallet_dominance']['n'], 'relativepower':item['wallet_dominance']['relativepower']})}>
                                                {this.render_detail_item('2', item['wallet_dominance'])}
                                            </div>
                                        </div>
                                    )}
                                    

                                    {index == 33 && (
                                        <div>
                                            <div style={{height:10}}/>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['ratio_x']['title'], 'number': item['ratio_x']['n'], 'relativepower': item['ratio_x']['relativepower']})}>
                                                {this.render_detail_item('2', item['ratio_x'])}
                                            </div>
                                        </div>
                                    )}
                                    

                                    {index == 34 && (
                                        <div>
                                            <div style={{height:10}}/>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['ratio_y']['title'], 'number':item['ratio_y']['n'], 'relativepower':item['ratio_y']['relativepower']})}>
                                                {this.render_detail_item('2', item['ratio_y'])}
                                            </div>
                                        </div>
                                    )}
                                    
                                    {index == 35 && (<div style={{height:10}}/>)}
                                    {index == 35 && this.render_detail_item('3', item['combined_exchange_ratio'])}
                                    {/* <div style={{height:10}}/> */}
                                    {/* {this.show_24_hour_volume_data(selected_object, symbol)} */}

                                    
                                    {index == 36 && this.render_price_of_token(selected_object)}
                                    {index == 36 &&this.render_detail_item('0')}

                                    {index == 37 && (
                                        <div>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['block_limit']['title'], 'number':item['block_limit']['n'], 'relativepower':item['block_limit']['relativepower']})}>
                                                {this.render_detail_item('2', item['block_limit'])}
                                            </div>
                                        </div>
                                    )}
                                    
                                    {index == 38 && (<div style={{height:10}}/>)}
                                    {index == 38 && this.render_detail_item('3', item['internal_block_halfing_proportion'])}
                                    {index == 39 && (<div style={{height:10}}/>)}
                                    {index == 39 && this.render_detail_item('3', item['block_limit_reduction_proportion'])}
                                    {index == 40 && (<div style={{height:10}}/>)}
                                    {index == 40 && this.render_detail_item('3', item['block_reset_limit'])}
                                    {index == 41 && (<div style={{height:10}}/>)}
                                    {index == 41 && this.render_detail_item('3', item['block_limit_sensitivity'])}
                                    {/* <div style={{height:10}}/> */}
                                    {/* {this.render_detail_item('3', item['default_authority_mint_limit'])} */}
                                    {index == 42 && (<div style={{height:10}}/>)}
                                    {index == 42 && this.render_detail_item('3', item['block_halfing_type'])}


                                    {index == 43 && this.render_detail_item('0')}
                                    {index == 44 && (
                                        <div>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['maturity_limit']['title'], 'number':item['maturity_limit']['n'], 'relativepower':item['maturity_limit']['relativepower']})}>
                                                {this.render_detail_item('2', item['maturity_limit'])}
                                            </div>
                                        </div>
                                    )}
                                    

                                    {index == 45 && (<div style={{height:10}}/>)}
                                    {index == 45 && this.render_detail_item('3', item['active_block_limit_reduction_proportion'])}
                                    {index == 45 && this.render_proportion_ratio_chart(selected_object)}

                                    {index == 46 && (
                                        <div>
                                            <div style={{height:10}}/>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['active_mint_limit']['title'], 'number':item['active_mint_limit']['n'], 'relativepower':item['active_mint_limit']['relativepower']})}>
                                                {this.render_detail_item('2', item['active_mint_limit'])}
                                            </div>
                                        </div>
                                    )}
                                    


                                    {index == 47 && (<div style={{height:10}}/>)}
                                    {index == 47 && this.render_token_liquidity_balance(selected_object, symbol)}

                                    {index == 48 && this.render_last_swap_block(selected_object)}
                                    {index == 49 && this.render_last_swap_timestamp(selected_object)}
                                    {index == 50 && this.render_last_swap_transaction_count(selected_object)}
                                    {index == 51 && this.render_last_entered_contracts_count(selected_object)}

                                    

                                    {index == 52 && this.render_mint_dump_token_button(selected_object, item)}

                                    {index == 53 && this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2562']/* 'Make a token transfer to a specified account' */, 'title':this.props.app_state.loc['2563']/* '💸 Transfer' */})}

                                    {index == 54 && (
                                        <div>
                                            <div style={{height:10}}/>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['1849']/* 'Your Balance' */, 'number':selected_object['balance'], 'relativepower':symbol})}>
                                                {this.render_detail_item('2', { 'style':'l', 'title':this.props.app_state.loc['1849']/* 'Your Balance' */, 'subtitle':this.format_power_figure(selected_object['balance']), 'barwidth':this.calculate_bar_width(selected_object['balance']), 'number':this.format_account_balance_figure(selected_object['balance']), 'barcolor':'', 'relativepower':symbol, })}
                                            </div> 
                                        </div>
                                    )}
                                    

                                    {index == 55 && this.render_transfer_button(selected_object)}
                                    
                                    {index == 56 && this.render_auth_modify_button(selected_object)}

                                    {index == 57 && this.render_exchange_transfer_button(selected_object)}

                                    {index == 57 && this.render_exchange_deposit_button(selected_object)}

                                    {index == 58 && this.render_freeze_unfreeze_tokens_button(selected_object)}

                                    {index == 59 && this.render_authmint_tokens_button(selected_object)}

                                    {index == 60 && this.render_moderator_button(selected_object)}

                                    {index == 61 && this.render_basic_edit_object_button(selected_object)}

                                    {index == 62 && this.render_pin_exchange_button(selected_object)}

                                    {index == 63 && this.render_detail_item('0')}
                                    {index == 64 && this.render_detail_item('0')}
                                    {index == 64 && (<div style={{height:1}}/>)}
                                </div>
                            );
                        }}
                    />
                    
                </div>
            </div>
        )
    }

    render_object_views(object){
        const e5_id = object['e5_id']
        const hits = this.props.app_state.object_view_data[e5_id] == null ? 0 : this.props.app_state.object_view_data[e5_id]['all_hits']
        if(hits > 0){
            return(
                <div>
                    <div onClick={() => this.when_object_views_clicked(e5_id)}>
                        {this.props.render_object_view_count_message(hits, e5_id)}
                    </div>
                    <div style={{height: 10}}/>
                    {this.render_object_views_chart_if_enabled(e5_id)}
                </div>
            )
        }
    }

    when_object_views_clicked(e5_id){
        const clone = (this.state.viewed_objects_views_full || []).slice()
        const pos = clone.indexOf(e5_id)
        if(pos == -1){
            clone.push(e5_id)
        }
        else {
            clone.splice(pos, 1)
        }
        this.setState({viewed_objects_views_full: clone})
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

    render_object_views_chart_if_enabled(e5_id){
        if(this.state.viewed_objects_views_full != null && this.state.viewed_objects_views_full.includes(e5_id)){
            const view_data = this.props.app_state.object_view_data[e5_id]['entries']
            const sorted_view_data = this.sortByAttributeDescending(view_data, 'time').reverse()//from least recent to most recent
            const time_filter_tags_object = this.state.selected_time_filter_chart_tags_object2 || this.selected_time_filter_chart_tags_object()
            const filter_time = this.get_filter_end_time(time_filter_tags_object)
            const upload_data_filtered = sorted_view_data.filter(function (trend_hit) {
                return (trend_hit['time'] > filter_time)
            });
            const upload_data_dps = this.props.get_upload_data_datapoints(upload_data_filtered)
            return(
                <div>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527cm']/* 'Post Views.' */, 'details':this.props.app_state.loc['a2527cn']/* 'Chart containing the post\'s views over time.' */, 'size':'l'})}
                    <div style={{height: 10}}/>

                    {this.render_detail_item('6', {'dataPoints':upload_data_dps.dps, 'start_time': upload_data_dps.starting_time, 'end_time':upload_data_dps.ending_time})}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527co']/* 'Y-Axis: Views' */, 'details':this.props.app_state.loc['2391']/* 'X-Axis: Time' */, 'size':'s'})}

                    <Tags font={this.props.app_state.font} page_tags_object={time_filter_tags_object} tag_size={'l'} when_tags_updated={this.when_selected_time_filter_chart_tags_object_updated2.bind(this)} theme={this.props.theme}/>

                    {this.render_detail_item('0')}
                    {this.props.render_object_metadata_if_exists(e5_id)}
                </div>
            )
        }
    }

    when_selected_time_filter_chart_tags_object_updated2(tag_obj){
        this.setState({selected_time_filter_chart_tags_object2: tag_obj})
    }

    selected_time_filter_chart_tags_object(){
        return{
            'i':{
                active:'e', 
            },
            'e':[
                ['xor','',0], ['e','1h','24h', '7d', '30d', '6mo', this.props.app_state.loc['1416']/* 'all-time' */], [6]
            ],
        };
    }

    get_filter_end_time(selected_time_filter_chart_tags_object){
        var selected_item = this.get_selected_item(selected_time_filter_chart_tags_object, selected_time_filter_chart_tags_object['i'].active)

        var filter_value = 60*60
        if(selected_item == '1h'){
            filter_value = 60*60
        }
        else if(selected_item == '24h'){
            filter_value = 60*60*24
        }
        else if(selected_item == '7d'){
            filter_value = 60*60*24*7
        }
        else if(selected_item == '30d'){
            filter_value = 60*60*24*30
        }
        else if(selected_item == '6mo'){
            filter_value = 60*60*24*30*6
        }
        else if(selected_item == this.props.app_state.loc['1416']/* 'all-time' */){
            filter_value = 10**10
        }

        return Date.now() - (filter_value * 1000)
    }

    copy_id_to_clipboard(object){
        navigator.clipboard.writeText('e'+object['id'])
        this.props.notify(this.props.app_state.loc['1403']/* Copied to clipboard. */, 800)
    }

    show_moderator_note_if_any(object){
        if(this.props.app_state.moderator_notes_by_my_following.length == 0 || this.props.app_state.user_account_id[object['e5']] == object['author']) return;
        var note_to_apply = []
        for(var n=0; n<this.props.app_state.moderator_notes_by_my_following.length; n++){
            const focused_note = this.props.app_state.moderator_notes_by_my_following[n]
            var hit_count = 0
            for(var k=0; k<focused_note['keywords'].length; k++){
                const keyword_target = focused_note['keywords'][k]
                if(object['ipfs'] != null && object['ipfs'].entered_title_text.includes(keyword_target)){
                    hit_count ++
                }
                else if(this.get_senders_name(object['author'], object) == keyword_target || object['author'] == keyword_target){
                    hit_count++
                }
                else if(object['ipfs'] != null && object['ipfs'].entered_indexing_tags.includes(keyword_target)){
                    hit_count ++
                }
                else if(object['ipfs'] != null && object['ipfs'].entered_symbol_text.includes(keyword_target)){
                    hit_count ++
                }
            }

            if(((focused_note['type'] == 'all' && hit_count == focused_note['keywords'].length) || (focused_note['type'] == 'one' && hit_count != 0)) && focused_note['visibility_end_time'] >= (Date.now()/1000)){
                note_to_apply.push(focused_note)
            }
        }
        if(note_to_apply.length != 0){
            const identifier = object['e5_id']
            const note_index = this.state.note_index == null || this.state.note_index[identifier] == null ? 0 : this.state.note_index[identifier];
            const note_count_message = `(${note_index+1}/${note_to_apply.length})`
            return(
                <div>
                    <div onClick={() => this.update_note_object_index(note_to_apply, identifier)}>
                        {this.render_detail_item('3', {'size':'s', 'title':this.props.app_state.loc['1593is']/* '⚠️ Moderator Note $' */.replace('$', note_count_message), 'details':note_to_apply[note_index]['message']})}
                        {this.props.render_files_part(note_to_apply[note_index]['entered_file_objects'])}
                    </div>
                    <div style={{height:10}}/>
                </div>
            )
        }
    }

    update_note_object_index(note_to_apply, identifier){
        var clone = this.state.note_index == null ? {} : structuredClone(this.state.note_index)
        if(clone[identifier] == null){
            clone[identifier] = 0
        }
        if(clone[identifier] + 1 == note_to_apply.length){
            clone[identifier] = 0
        }
        else{
            clone[identifier] ++
        }
        this.setState({note_index: clone})
    }

    add_to_contacts2(object){
        this.props.add_id_to_contacts(object['author'], object)
    }

    render_post_state(object){
        return;
        // const country_data = this.props.app_state.country_data
        // const object_country = object['ipfs'].device_country
        // const country_item_data = country_data.find(e => e.name === object_country)
        // if(country_item_data != null){
        //     var obj = {'g':'🟢', 'r':'🔴', 'b':'🔵', 'y':'🟡', 'o':'🟠', 'p':'🟣'}
        //     var country_color = obj[country_item_data.color[0]]
        //     var title = country_item_data.code /* +' '+country_item_data.emoji */
        //     var details = country_color+' '+country_item_data.call_code
        //     var channeling_id = object['ipfs'].get_content_channeling_object == null ? 3 : this.get_selected_item2(object['ipfs'].get_content_channeling_object, 'e')
        //     if(channeling_id == 1){
        //         return(
        //             <div>
        //                 {this.render_detail_item('3', {'size':'l', 'title':title, 'details':details})}
        //                 <div style={{height:10}}/>
        //             </div>
        //         )
        //     }
        //     else if(channeling_id == 2){
        //         var text = country_color+' '+object['ipfs'].device_language_setting
        //         return(
        //             <div>
        //                 {this.render_detail_item('4', {'text':text, 'textsize':'13px', 'font':this.props.app_state.font})}
        //                 <div style={{height:10}}/>
        //             </div>
        //         )
        //     }
        //     else{
        //         var text = '⚫ '+this.props.app_state.loc['1233']/* 'international' */
        //         return(
        //             <div>
        //                 {this.render_detail_item('4', {'text':text, 'textsize':'13px', 'font':this.props.app_state.font})}
        //                 <div style={{height:10}}/>
        //             </div>
        //         )
        //     }
        // }
    }

    get_selected_item2(object, option){
        return object[option][2][0]
    }

    render_token_type(object){
        if(object['ipfs'] != null && object['ipfs'].token_type != null){
            var obj = {
                'e':this.props.app_state.loc['629']/* '📈 e-Token' */,
                'paid':this.props.app_state.loc['631']/* '☝️ Paid Token' */,
                'free':this.props.app_state.loc['633']/* '🫰 Free Token' */,
                'utility':this.props.app_state.loc['635']/* '🔧 Utility Token' */,
                'end':this.props.app_state.loc['2769'],
                'custom':this.props.app_state.loc['2447p']/* 'Custom Token.' */,
            }
            const title = this.props.app_state.loc['2447q']/* 'Token Type.' */
            const details = obj[object['ipfs'].token_type]
            return(
                <div>
                    {this.render_detail_item('3', {'size':'l', 'title':title, 'details':details})}
                    <div style={{height:10}}/>
                </div>
            )
        }
    }

    render_pin_exchange_button(object){
        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2447r']/* Pin the exchange to your feed' */, 'title':this.props.app_state.loc['2447s']/* 'Pin Exchange' */})}
                <div style={{height:10}}/>
                <div onClick={()=> this.when_pin_exchange_clicked(object)}>
                    {this.render_detail_item('5', {'text':this.props.app_state.loc['2447t']/* 'Pin/Unpin Exchange' */, 'action':''},)}
                </div>
            </div>
        )
    }

    when_pin_exchange_clicked(object){
        this.props.pin_token(object)
    }

    when_banner_clicked(selected_object){
        let me = this;
        if(Date.now() - this.last_all_click_time < 400){
            //double tap
            clearTimeout(this.all_timeout);
            var user_country = this.props.app_state.device_country
            if(selected_object['id'] == 5 && this.props.app_state.e5s[selected_object['e5']].spend_access != null && !this.props.app_state.e5s[selected_object['e5']].spend_access.includes(user_country)){
            }
            else if(selected_object['hidden'] == true || !this.is_token_in_my_channeling(selected_object) || selected_object['interactible_hidden'] == true){
            }
            else{
                this.open_mint_burn_spend_token_ui(selected_object)
            }
        }else{
            this.all_timeout = setTimeout(function() {
                //single tap
                clearTimeout(this.all_timeout);
                if(bigInt(selected_object['balance']).notEquals(bigInt('0'))){
                    me.open_transfer_ui(selected_object)
                }
            }, 400);
        }
        this.last_all_click_time = Date.now();
    }

    render_transfer_button(selected_object){
        if(bigInt(selected_object['balance']).equals(bigInt('0'))) return;
        return(
            <div>
                <div style={{height:10}}/>
                <div onClick={()=>this.open_transfer_ui(selected_object)}>
                    {this.render_detail_item('5', {'text':this.props.app_state.loc['2347']/* 'Transfer' */, 'action':''},)}
                </div>
            </div>
        )
    }

    render_mint_dump_token_button(object, item){
        var user_country = this.props.app_state.device_country
        if(object['id'] == 5 && this.props.app_state.e5s[object['e5']].spend_access != null && !this.props.app_state.e5s[object['e5']].spend_access.includes(user_country)) return;
        
        if(object['hidden'] == true || !this.is_token_in_my_channeling(object) || object['interactible_hidden'] == true){
            return;
        }
        return(
            <div>
                <div style={{height:10}}/>
                {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2560']/* 'Mint or Dump the token to a specified account' */, 'title':this.props.app_state.loc['2561']/* '🌱 Mint/Dump' */})}
                <div style={{height:10}}/>
                <div onClick={()=>this.open_mint_burn_spend_token_ui(object)}>
                    {this.render_detail_item('5', item['mint_burn_button'])}
                </div>
                {this.render_detail_item('0')}
            </div>
        )
    }

    is_token_in_my_channeling(object){
        var device_country = this.props.app_state.device_country
        var ipfs = object['ipfs']
        if(
            ipfs == null || 
            ipfs.spend_exchange_allowed_countries == null || 
            ipfs.spend_exchange_allowed_countries.includes(device_country) || 
            ipfs.spend_exchange_allowed_countries.length == 0
        ){
            return true
        }

        return false
    }

    render_object_age(object, item){
        if(object['id'] != 5){
            return(
                <div>
                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 0px 5px 0px', 'border-radius': '8px' }}>
                        {this.render_detail_item('2', item['age'])}
                    </div>
                    <div style={{ height: 10 }} />
                </div>
            )
        }
    }

    render_token_liquidity_balance(selected_object, symbol){
        var buy_exchanges_count = selected_object['data'][3].length
        var is_type_spend = false

        if(buy_exchanges_count == 1 && selected_object['data'][3][0] == 0){
            is_type_spend = true
        }
        if(selected_object['id'] != 5 && !is_type_spend){
            // const datapoints = this.get_all_deposited_amount_data_points(selected_object)
            // const selected_exchange_id = this.get_selected_token_liquidity_buy_token_item(selected_object)
            // const selected_exchange = this.get_token_symbol_from_id(selected_exchange_id, selected_object)

            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2564']/* 'The exchanges balance for each of the tokens used to buy ' */+symbol, 'title':this.props.app_state.loc['2565']/* 'Buy Token Liquidity' */})}
                    <div style={{height:10}}/>

                    {this.render_buy_token_uis(selected_object)}
                    {/* <div style={{height:10}}/>

                    {this.load_my_used_exchange_objects(selected_object['data'][3], selected_exchange_id, selected_object)}
                    <div style={{height:10}}/>

                    {this.render_detail_item('6', {'dataPoints':datapoints.dps, 'start_time':datapoints.starting_time, 'scale':datapoints.scale})}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2214c'] 'Y-Axis: Total in ' +selected_exchange, 'details':this.props.app_state.loc['2275'] 'X-Axis: Time' , 'size':'l'})} */}

                    {this.render_detail_item('0')}
                </div>
            )
        }
    }

    get_selected_token_liquidity_buy_token_item(object){
        if(this.state.selected_exchange_item[object['e5_id']] == null){
            return object['data'][3][0]
        }else{
            return this.state.selected_exchange_item[object['e5_id']]
        }
    }

    get_all_deposited_amount_data_points(object){
        const sends = object['sends']
        const receipts = object['receipts']

        const all_events = []
        sends.forEach(send_event => {
            all_events.push({'time':parseInt(send_event.returnValues.p5/* timestamp */), 'action':'Sent', 'event':send_event})
        });
        receipts.forEach(receipt_event => {
            all_events.push({'time':parseInt(receipt_event.returnValues.p5/* timestamp */), 'action':'Received', 'event':receipt_event})
        });

        return this.get_deposit_amount_data_points(this.sortByAttributeDescending(all_events, 'time'))
    }

    get_deposit_amount_data_points(events){
        var data = []
        var max_amount = bigInt(0);
        var active_balance = bigInt(0)
        var data_time_mapping = {}
        try{
            for(var i=0; i<events.length; i++){
                if(i == 0){
                    if(events[i]['action'] == 'Received'){
                        data.push(bigInt(this.get_actual_number(events[i]['event'].returnValues.p4/* amount */, events[i]['event'].returnValues.p7/* depth */)))
                    }
                    else if(events[i]['action'] == 'Update'){
                        data.push(bigInt(events[i]['event'].returnValues.p3/* new_balance */))
                    }
                    else if(events[i]['action'] == 'DepthMint'){
                        var val = bigInt(this.get_actual_number(events[i]['event'].returnValues.p5/* amount */, events[i]['event'].returnValues.p4/* depth_val */))
                        data.push(val)
                        active_balance = val
                    }
                    max_amount = bigInt(data[data.length-1])
                }else{
                    if(events[i]['action'] == 'Received'){
                        data.push(bigInt(data[data.length-1]).add(bigInt(this.get_actual_number(events[i]['event'].returnValues.p4/* amount */, events[i]['event'].returnValues.p7/* depth */))))
                    }
                    else if(events[i]['action'] == 'Update'){
                        var val = bigInt(events[i]['event'].returnValues.p3/* new_balance */)
                        if(!active_balance.greater(bigInt('1e72'))){
                            data.push(val)
                        }
                    }
                    else if(events[i]['action'] == 'DepthMint'){
                        var val = bigInt(this.get_actual_number(events[i]['event'].returnValues.p5/* amount */, events[i]['event'].returnValues.p4/* depth_val */))
                        data.push(active_balance.plus(val))
                        active_balance = active_balance.plus(val)
                    }
                    else{
                        if(bigInt(data[data.length-1]).greaterOrEquals(bigInt(this.get_actual_number(events[i]['event'].returnValues.p4/* amount */, events[i]['event'].returnValues.p7/* depth */)))){
                            var val = bigInt(data[data.length-1]).minus(bigInt(this.get_actual_number(events[i]['event'].returnValues.p4/* amount */, events[i]['event'].returnValues.p7/* depth */)))
                            data.push(val)
                        }
                    }
                    if(bigInt(max_amount).lesser(data[data.length-1])){
                       max_amount = bigInt(data[data.length-1]) 
                    }
                }
                data_time_mapping[data.length-1] = events[i]['timestamp']

                if(i==events.length-1){
                    var diff = Date.now()/1000 - events[i]['timestamp']
                    var t_diff = parseInt(events[i]['timestamp'])+0;
                    for(var t=0; t<diff; t+=(61*2651)){
                        data.push(data[data.length-1]) 
                        t_diff+=(60*100)
                        data_time_mapping[data.length-1] = t_diff     
                    }
                }
                else{
                    var diff = events[i+1]['timestamp'] - events[i]['timestamp']
                    var t_diff = parseInt(events[i]['timestamp'])+0;
                    for(var t=0; t<diff; t+=(61*2651)){
                        data.push(data[data.length-1])
                        t_diff+=(60*100)
                        data_time_mapping[data.length-1] = t_diff      
                    }
                }
            }
        }catch(e){
            console.log(e)
        }

        
        const slice_pos = Math.floor(data.length * this.props.app_state.graph_slice_proportion)
        data = data.slice(slice_pos)
        const chart_starting_time = data_time_mapping[slice_pos] * 1000


        var xVal = 1, yVal = 0;
        var dps = [];
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;
        var largest_number = max_amount
        var recorded = false;
        for(var i = 0; i < noOfDps; i++) {
            if(largest_number == 0) yVal = 0
            else yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest_number))
            
            if(yVal != null && data[factor * xVal] != null){
                if(i%(Math.round(noOfDps/4)) == 0 && i != 0 && !recorded){
                    // recorded = true
                    dps.push({x: xVal,y: yVal, indexLabel: ""+this.format_account_balance_figure(data[factor * xVal])});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            }
        }

        // console.log('deposit_amount_data_points', 'dps', dps)
        
        return { dps, scale: bigInt(largest_number).divide(100), starting_time: chart_starting_time }
    }

    load_my_used_exchange_objects(items, selected_exchange, object){
        return(
            <div style={{'margin':'3px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '0px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={()=>this.when_view_account_exchange_tapped(item, object)}>
                            {this.render_exchange_item(item, selected_exchange, object)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    when_view_account_exchange_tapped(exchange_id, object){
        const e5_id = object['e5_id']
        const clone = structuredClone(this.state.selected_exchange_item)
        clone[e5_id] = exchange_id;
        this.setState({selected_exchange_item: clone});
    }

    render_exchange_item(item, selected_exchange, object){
        var e5 = object['e5']
        var title = this.get_token_name_from_id(item, object)
        var details = this.get_token_symbol_from_id(item, object)
        var image = this.props.app_state.token_thumbnail_directory[e5][item]
        if(selected_exchange == item){
            return(
                <div>
                    {this.render_detail_item('14', {'title':title, 'image':image,'details':details, 'size':'s', 'border_radius':'9px', 'img_size':30})}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '3px 5px 0px 5px'}}/>
                </div>
            )
        }else{
            return(
                <div>
                    {this.render_detail_item('14', {'title':title, 'image':image, 'details':details, 'size':'s', 'border_radius':'9px', 'img_size':30})}
                </div>
            )
        }
    }

    get_token_symbol_from_id(exchange_id, object){
        var e5 = object['e5']
        var symbol = this.props.app_state.token_directory[e5][exchange_id]
        if(symbol == null) return exchange_id
        return symbol
    }

    get_token_name_from_id(exchange_id, object){
        var e5 = object['e5']
        var name = this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[e5+exchange_id]
        if(name == null) return exchange_id
        return name
    }




    when_block_limit_chart_tags_objectt_updated(tag_obj){
        this.setState({block_limit_chart_tags_object: tag_obj})
    }
    
    when_total_supply_chart_tags_object_updated(tag_obj){
        this.setState({total_supply_chart_tags_object: tag_obj})
    }

    render_revoke_author_privelages_event(object){
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        var events = this.get_moderator_item_logs(object, 'revoke_privelages')

        if(object['id'] == 5) return;

        if(events.length != 0){
            return(
                <div>
                    <div style={{height:10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2566']/* 'Author Moderator Privelages Disabled' */, 'details':this.props.app_state.loc['2567']/* 'Author of Object is not a Moderator by default' */, 'size':'l'})}
                </div>
            )
        }else{
            return(
                <div>
                    <div style={{height:10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2568']/* 'Author Moderator Privelages Enabled' */, 'details':this.props.app_state.loc['2569']/* 'Author of Object is a Moderator by default' */, 'size':'l'})}
                </div>
            )
        }
    }

    render_price_of_token(selected_object){
        // var selected_item = this.props.selected_spend_item
        // var selected_object = this.get_exchange_tokens(5)[selected_item]

        var input_amount = 1
        var input_reserve_ratio = selected_object['data'][2][0]
        var output_reserve_ratio = selected_object['data'][2][1]
        var price = this.calculate_price(input_amount, input_reserve_ratio, output_reserve_ratio, selected_object)
        var buy_tokens = [].concat(selected_object['data'][3])
        var buy_amounts = [].concat(selected_object['data'][4])
        var buy_depths = [].concat(selected_object['data'][5])

        if(buy_tokens.length == 1 && buy_tokens[0] == 0 && buy_amounts[0] == 0){
            return;
        }

        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2570']/* 'The amount you get when selling one unit of the token.' */, 'title':this.props.app_state.loc['2571']/* 'Token Price' */})}
                <div style={{height:10}}/>

                <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px'}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px', 'margin':'0px'}}>
                        {buy_tokens.map((item, index) => (
                            <li style={{'padding': '1px'}}>
                                {this.render_detail_item('2', {'style':'l','title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[selected_object['e5']+item], 'subtitle':this.format_power_figure(this.calculate_price_from_sell_action(buy_amounts[index], price)), 'barwidth':this.calculate_bar_width(this.calculate_price_from_sell_action(buy_amounts[index], price)), 'number':this.format_price(this.calculate_price_from_sell_action(buy_amounts[index], price)), 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item]})}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        )
    }

    calculate_price(input_amount, input_reserve_ratio, output_reserve_ratio, selected_object){
        // var selected_item = this.props.selected_spend_item
        // var selected_object = this.get_exchange_tokens(5)[selected_item]
        var token_type = selected_object['data'][0][3]
        if(token_type == 3){
            var price = (bigInt(input_amount).times(bigInt(output_reserve_ratio))).divide(bigInt(input_reserve_ratio).plus(input_amount))
            if(price == 0){
                price = (input_amount * output_reserve_ratio) / (input_reserve_ratio + input_amount)
            }
            return price
        }else{
            var price = (bigInt(input_amount).times(bigInt(output_reserve_ratio))).divide(bigInt(input_reserve_ratio))
            if(price == 0){
                price = (input_amount * output_reserve_ratio) / (input_reserve_ratio)
            }
            return price
        }
    }

    calculate_price_from_sell_action(amount, price){
        if(amount >10**18 || price >10**18){
            return bigInt(amount).times(bigInt(price))
        }else{
            return (amount*price)
        }
    }

    format_price(price_value){
        if(price_value > 1000){
            return this.format_account_balance_figure(price_value)
        }
        else{
            let roundedNumber = parseFloat(price_value.toFixed(7));
            return roundedNumber
        }
    }

    get_access_rights_status(value){
        if(value == true){
            return this.props.app_state.loc['2140']/* 'Enabled' */
        }else{
            return this.props.app_state.loc['2141']/* 'Disabled' */
        }
    }

    open_mint_burn_spend_token_ui(selected_object){
        this.props.open_mint_burn_token_ui(selected_object)
    }

    open_transfer_ui(selected_object){
        this.props.open_transfer_ui(selected_object)
    }

    open_modify_token_ui(selected_object){
        this.props.open_modify_token_ui(selected_object)
    }

    open_exchange_transfers_ui(selected_object){
        this.props.open_exchange_transfers_ui(selected_object)
    }

    open_freeze_unfreeze_ui(selected_object){
        this.props.open_freeze_unfreeze_ui(selected_object)
    }

    open_authmint_ui(selected_object){
        this.props.open_authmint_ui(selected_object)
    }

    open_moderator_ui(selected_object){
        this.props.open_moderator_ui(selected_object)
    }


    render_last_swap_block(selected_object){
        // var selected_item = this.props.selected_spend_item
        // var selected_object = this.get_exchange_tokens(5)[selected_item]

        if(selected_object['account_data'][0] != 0){
            return(
                <div>
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2357']/* 'Last Swap Block' */, 'title':selected_object['account_data'][0]})}
                    <div style={{height:10}}/>
                </div>
            )
        }
    }

    render_last_swap_timestamp(selected_object){
        // var selected_item = this.props.selected_spend_item
        // var selected_object = this.get_exchange_tokens(5)[selected_item]

        if(selected_object['account_data'][1] != 0){
            return(
                <div>
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2358']/* 'Last Swap Age' */, 'title': this.get_time_difference(selected_object['account_data'][1]) })}
                    <div style={{height:10}}/>
                </div>
            )
        }
    }

    render_last_swap_transaction_count(selected_object){
        // var selected_item = this.props.selected_spend_item
        // var selected_object = this.get_exchange_tokens(5)[selected_item]

        if(selected_object['account_data'][2] != 0){
            return(
                <div>
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2359']/* 'Last Swap Transactions Count' */, 'title':selected_object['account_data'][2]})}
                    <div style={{height:10}}/>
                </div>
            )
        }
    }

    render_last_entered_contracts_count(selected_object){
        // var selected_item = this.props.selected_spend_item
        // var selected_object = this.get_exchange_tokens(5)[selected_item]

        if(selected_object['account_data'][3] !=0){
            return(
                <div>
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2360']/* 'Last Entered Contracts Count' */, 'title':selected_object['account_data'][3]})}
                    <div style={{height:10}}/>
                </div>
            )
        }
    }

    render_auth_modify_button(object){
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        var contract_config = object['data'][1]
        var my_account = this.props.app_state.user_account_id[object['e5']]
        if(object['id'] != 5 && contract_config[9/* exchange_authority */] == my_account){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2361']/* 'Modify Token' */, 'details':this.props.app_state.loc['2362']/* 'Modify the configuration of the exchange directly.' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_modify_token_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2572']/* 'Modify Exchanage' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    render_exchange_transfer_button(object){
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        var contract_config = object['data'][1]
        var my_account = this.props.app_state.user_account_id[object['e5']]
        if(object['id'] != 5 && contract_config[9/* exchange_authority */] == my_account && object['hidden'] == false){
            return(
                <div>
                    {this.render_detail_item('0')}         
                    
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2363']/* 'Exchange Transfer' */, 'details':this.props.app_state.loc['2364']/* 'Transfer tokens from the exchanges account to a specified target.' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    {this.render_buy_token_uis(object)}
                    <div style={{height:10}}/>
                    
                    <div onClick={()=>this.open_exchange_transfers_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2365']/* 'Run Transfers' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    render_exchange_deposit_button(object){
        if(object['id'] != 5 && object['hidden'] == false){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2447bc']/* '💵 Exchange Deposit' */, 'details':this.props.app_state.loc['2447bd']/* 'Deposit tokens in the exchange\'s account.' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_exchange_deposit_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2365']/* 'Run Transfers' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    open_exchange_deposit_ui(object){
        this.props.show_exchange_deposit_bottomsheet(object)
    }

    render_freeze_unfreeze_tokens_button(object){
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        var contract_config = object['data'][1]
        var my_account = this.props.app_state.user_account_id[object['e5']]
        if(object['id'] != 5 && contract_config[9/* exchange_authority */] == my_account){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2366']/* 'Freeze/Unfreeze Tokens' */, 'details':this.props.app_state.loc['2367']/* 'Freeze or unfreeze a given accounts balance.' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_freeze_unfreeze_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2368']/* 'Freeze/Unfreeze' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }


    render_authmint_tokens_button(object){
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        var contract_config = object['data'][1]
        var my_account = this.props.app_state.user_account_id[object['e5']]
        if(object['id'] != 5 && contract_config[9/* exchange_authority */] == my_account){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2573']/* 'AuthMint Tokens' */, 'details':this.props.app_state.loc['2574']/* 'Bypass the exchanges restrictions and mint your token as an authority' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_authmint_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2575']/* 'AuthMint' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    render_moderator_button(object){
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        var my_account = this.props.app_state.user_account_id[object['e5']]
        if(object['id'] != 5 && (object['moderators'].includes(my_account) || object['event'].returnValues.p3 == my_account)){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2369']/* 'Perform Moderator Actions' */, 'details':this.props.app_state.loc['2576']/* 'Set an accounts access rights, moderator privelages or block an account' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_moderator_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2370']/* 'Perform Action' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }


    render_basic_edit_object_button(object){
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        var my_account = this.props.app_state.user_account_id[object['e5']]
        if(object['id'] != 5 && (object['event'].returnValues.p3 == my_account)){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2371']/* 'Edit Token Post' */, 'details':this.props.app_state.loc['2372']/* 'Change the basic details for your Token Post' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_basic_edit_token_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2373']/* 'Perform Action' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    open_basic_edit_token_ui(object){
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        this.props.open_edit_object('8', object)
    }


    get_spend_data(selected_object){
        // var selected_item = this.props.selected_spend_item
        // var selected_object = this.get_exchange_tokens(5)[selected_item]
        var title = selected_object['id'];
        var img = selected_object['img']
        var age = selected_object['event'] == null ? this.props.app_state.boot_times[selected_object['e5']]['block'] : selected_object['event'].returnValues.p5
        var time = selected_object['event'] == null ? this.props.app_state.boot_times[selected_object['e5']]['time'] : selected_object['event'].returnValues.p4
        
        var selected_obj_root_config = selected_object['data'][0];
        var selected_obj_config = selected_object['data'][1];
        var selected_obj_ratio_config = selected_object['data'][2];

        var type = selected_obj_root_config[3] == 3 ? this.props.app_state.loc['1808']/* 'Capped' */ : this.props.app_state.loc['1809']/* 'Uncapped' */
        var spend_type = selected_object['data'][0][3/* <3>token_type */] == 3 ? this.props.app_state.loc['3078']/* END */: this.props.app_state.loc['3079']/* SPEND */
        var is_auth_main_contract = selected_obj_config[9] == 2 ? this.props.app_state.loc['1810']/* '2 (Main Contract)' */: (selected_obj_config[9])
        var is_trust_fee_target_main_contract = selected_obj_config[10] == 2 ? this.props.app_state.loc['1810']/* '2 (Main Contract)' */: (selected_obj_config[10] == 0 ? this.props.app_state.loc['2374']/* '0 (Burn Account)' */: selected_obj_config[10])
        var halfing_type = selected_obj_config[15] == 0 ? this.props.app_state.loc['1811']/* 'Fixed'  */: this.props.app_state.loc['1812']/* 'Spread' */

        if(title == 5){
            title = selected_object['e5'].replace('E', '3')
        }

        var item = selected_object;
        var active_tags = item['ipfs'] == null ? [''+title, ''+type, this.props.app_state.loc['601']/* token */] : [].concat(item['ipfs'].entered_indexing_tags)
        var name = item['ipfs'] == null ? ''+title : item['ipfs'].entered_title_text
        var symbol = item['ipfs'] == null ? ''+spend_type : item['ipfs'].entered_symbol_text
        
        // var image = item['ipfs'] == null ? img : item['ipfs'].token_image
        var image = img
        if(item['ipfs']!= null){
            if(item['ipfs'].token_image!= null){
                image = this.get_image_from_file(item['ipfs'].token_image)
            }
        }
        var proportion_ratio_events = selected_object['proportion_ratio_data']
        var wallet_dominance = this.calculate_wallet_dominance(selected_object)

        var circulating_supply = this.get_circulating_supply(selected_object)

        const is_socket_job = selected_object['ipfs'] != null && selected_object['ipfs'].get_chain_or_indexer_job_object != null ? this.get_selected_item2(selected_object['ipfs'].get_chain_or_indexer_job_object, 'e') == 1 : false

        const title_image = is_socket_job == true ? (this.props.app_state.nitro_album_art[selected_object['event']['nitro_e5_id']] == null ? this.props.app_state.static_assets['empty_image'] : this.props.app_state.nitro_album_art[selected_object['event']['nitro_e5_id']]) : this.props.app_state.e5s[selected_object['e5']].e5_img

        return{
            'tags':{'active_tags':active_tags, 'index_option':'indexed', 'when_tapped':''},
            'banner-icon':{'header':name, 'subtitle':symbol, 'image':image},
            'token_name':{'title':name, 'details':this.props.app_state.loc['2447bh']/* 'Token Name' */, 'size':'l'},
            'token_symbol':{'title':symbol, 'details':this.props.app_state.loc['2447bi']/* 'Token Symbol' */, 'size':'l'},
            'token_id': {'title':'• '+number_with_commas(selected_object['id']), 'details':this.props.app_state.loc['2376']/* 'Token Identifier' */, 'size':'l', 'title_image':title_image, 'border_radius':'0%', 'text_image_border_radius':'6px'},
            'token_type': {'title':this.props.app_state.loc['2377']/* 'Token Class' */, 'details':type, 'size':'l'},
            'age': { 'style': 'l', 'title': this.props.app_state.loc['2378']/* 'Block Number' */, 'subtitle': this.props.app_state.loc['2494']/* 'age' */, 'barwidth': this.get_number_width(age), 'number': `${number_with_commas(age)}`, 'barcolor': '', 'relativepower': `${this.get_time_difference(time)} `+this.props.app_state.loc['2495']/* ago */, 'number_when_tapped':`${new Date(time*1000).toLocaleDateString(undefined, { weekday: 'short' })} ${(new Date(time*1000).toLocaleString())}`},

            'unlocked_supply': {'title':this.props.app_state.loc['679']/* 'Unlocked Supply' */, 'details':this.enabled_disabled(selected_obj_root_config[0]), 'size':'l'},
            'unlocked_liquidity': {'title':this.props.app_state.loc['1815']/* 'Unlocked Liquidity' */, 'details':this.enabled_disabled(selected_obj_root_config[1]), 'size':'l'},
            'fully_custom': {'title':this.props.app_state.loc['1816']/* 'Fully Custom' */, 'details':this.enabled_disabled(selected_obj_root_config[2]), 'size':'l'},

            'buy_limit':{'style':'l','title':this.props.app_state.loc['1817']/* Mint Limit' */, 'subtitle':this.format_power_figure(selected_obj_config[0]), 'barwidth':this.calculate_bar_width(selected_obj_config[0]), 'number':this.format_account_balance_figure(selected_obj_config[0]), 'relativepower':symbol, 'n':selected_obj_config[0]},
            
            'minimum_transactions_between_swap': {'title':selected_obj_config[2], 'details':this.props.app_state.loc['330']/* 'Minimum Transactions Between Swap' */, 'size':'l'},
            'minimum_blocks_between_swap': {'title':selected_obj_config[3], 'details':this.props.app_state.loc['331']/* 'Minimum Blocks Between Swap' */, 'size':'l'},
            'minimum_time_between_swap': {'title':this.get_time_diff(selected_obj_config[4]), 'details':this.props.app_state.loc['658']/* 'Minimum Time Between Swap' */, 'size':'l'},
            
            'trust_fee_proportion': {'title':this.format_proportion(selected_obj_config[7]), 'details':this.props.app_state.loc['660']/* 'Trust Fee' */, 'size':'l'},
            'exchange_authority': {'title':is_auth_main_contract, 'details':this.props.app_state.loc['1819']/* 'Exchange Authority Identifier' */, 'size':'l'},
            'trust_fee_target': {'title':is_trust_fee_target_main_contract, 'details':this.props.app_state.loc['1821']/* 'Trust Fee Target Identifier' */, 'size':'l'},

            'sell_limit':{'style':'l','title':this.props.app_state.loc['328']/* 'Sell Limit' */, 'subtitle':this.format_power_figure(selected_obj_config[11]), 'barwidth':this.calculate_bar_width(selected_obj_config[11]), 'number':this.format_account_balance_figure(selected_obj_config[11]), 'relativepower':symbol, 'n':selected_obj_config[11]},

            'minimum_entered_contracts_between_swap': {'title':selected_obj_config[13], 'details':this.props.app_state.loc['332']/* 'Minimum Entered Contracts Between Swap' */, 'size':'l'},
            'minimum_transactions_for_first_buy': {'title':selected_obj_config[17], 'details':this.props.app_state.loc['333']/* 'Minimum Transactions For First Buy' */, 'size':'l'},
            'minimum_entered_contracts_for_first_buy': {'title':selected_obj_config[18], 'details':this.props.app_state.loc['334']/* 'Minimum Entered Contracts For First Buy' */, 'size':'l'},

            'ratio_x':{'style':'l','title':this.props.app_state.loc['395']/* 'Exchange Ratio X' */, 'subtitle':this.format_power_figure(selected_obj_ratio_config[0]), 'barwidth':this.calculate_bar_width(selected_obj_ratio_config[0]), 'number':this.format_account_balance_figure(selected_obj_ratio_config[0]), 'relativepower':'', 'n':selected_obj_ratio_config[0]},
            'ratio_y':{'style':'l','title':this.props.app_state.loc['396']/* 'Exchange Ratio Y' */, 'subtitle':this.format_power_figure(selected_obj_ratio_config[1]), 'barwidth':this.calculate_bar_width(selected_obj_ratio_config[1]), 'number':this.format_account_balance_figure(selected_obj_ratio_config[1]), 'relativepower':'', 'n':selected_obj_ratio_config[1]},
            'combined_exchange_ratio': {'title':this.format_exchange_ratio(selected_obj_ratio_config[0], selected_obj_ratio_config[1]), 'details':this.props.app_state.loc['712']/* 'Exchange Ratio X:Y' */, 'size':'l'},

            'exchanges_liquidity':{'style':'l','title':this.props.app_state.loc['2579']/* 'Circulating Supply' */, 'subtitle':this.format_power_figure(circulating_supply), 'barwidth':this.calculate_bar_width(circulating_supply), 'number':this.format_account_balance_figure(circulating_supply), 'relativepower':symbol, 'n':circulating_supply},
            'mint_burn_button':{'text':this.props.app_state.loc['1822']/* 'Mint/Burn Token' */, 'action':''},

            'block_limit':{'style':'l','title':this.props.app_state.loc['335']/* 'Block Limit' */, 'subtitle':this.format_power_figure(selected_obj_config[1]), 'barwidth':this.calculate_bar_width(selected_obj_config[1]), 'number':this.format_account_balance_figure(selected_obj_config[1]), 'relativepower':symbol, 'n':selected_obj_config[1]},
            'internal_block_halfing_proportion': {'title':this.format_proportion(selected_obj_config[5]), 'details':this.props.app_state.loc['338']/* 'Internal Block Halving Proportion' */, 'size':'l'},
            'block_limit_reduction_proportion': {'title':this.format_proportion(selected_obj_config[6]), 'details':this.props.app_state.loc['339']/* 'Block Limit Reduction Proportion' */, 'size':'l'},
            
            'block_reset_limit': {'title':selected_obj_config[8], 'details':this.props.app_state.loc['340']/* 'Block Reset Limit' */, 'size':'l'},
            'block_limit_sensitivity': {'title':selected_obj_config[12], 'details':this.props.app_state.loc['341']/* 'Block Limit Sensitivity' */, 'size':'l'},
            'default_authority_mint_limit': {'title':this.format_proportion(selected_obj_config[14]), 'details':this.props.app_state.loc['1823']/* 'Authority Mint Limit (percentage of supply)' */, 'size':'l'},
            'block_halfing_type': {'title':halfing_type, 'details':this.props.app_state.loc['336']/* 'Halving Type' */, 'size':'l'},
            'maturity_limit':{'style':'l','title':this.props.app_state.loc['337']/* 'Maturity Limit' */, 'subtitle':this.format_power_figure(selected_obj_config[16]), 'barwidth':this.calculate_bar_width(selected_obj_config[16]), 'number':this.format_account_balance_figure(selected_obj_config[16]), 'relativepower':symbol, 'n':selected_obj_config[16]},

            'current_block_mint_total':{'style':'l','title':this.props.app_state.loc['1824']/* 'Current Block Mint Total' */, 'subtitle':this.format_power_figure(selected_obj_ratio_config[4]), 'barwidth':this.calculate_bar_width(selected_obj_ratio_config[4]), 'number':this.format_account_balance_figure(selected_obj_ratio_config[4]), 'relativepower':symbol, 'n':selected_obj_ratio_config[4]},
            'active_block_limit_reduction_proportion': {'title':this.format_proportion(selected_obj_ratio_config[6]), 'details':this.props.app_state.loc['1825']/* 'Active Block Limit Reduction Proportion' */, 'size':'l'},
            
            'active_mint_limit':{'style':'l','title':this.props.app_state.loc['2602a']/* 'Active Mint Limit.' */, 'subtitle':this.format_power_figure(this.calculate_active_mint_limit(selected_object)), 'barwidth':this.calculate_bar_width(this.calculate_active_mint_limit(selected_object)), 'number':this.format_account_balance_figure(this.calculate_active_mint_limit(selected_object)), 'relativepower':symbol, 'n':this.calculate_active_mint_limit(selected_object)},

            'wallet_dominance':{'style':'l','title':this.props.app_state.loc['2447a']/* 'Wallet Dominance' */, 'subtitle':this.format_power_figure(wallet_dominance), 'barwidth':this.calculate_bar_width(wallet_dominance), 'number':(wallet_dominance)+'%', 'relativepower':this.props.app_state.loc['1881']/* proportion */},
            '':{},
            '':{},
        }
    }

    calculate_wallet_dominance(object){
        var max_supply = this.get_circulating_supply(object) 
        var my_balance = object['balance'];
        if(my_balance == 0 || max_supply == 0) return 0
        var percentage = (my_balance * 100) / max_supply
        // var percentage = (bigInt(my_balance).multiply(100)).divide(max_supply)
        return percentage.toFixed(4)
    }

    get_circulating_supply(object){
        var selected_obj_ratio_config = object['data'][2];
        var active_supply = selected_obj_ratio_config[2]
        if(object['ipfs'] != null){
            var depth = object['ipfs'].default_depth == null ? 0 : object['ipfs'].default_depth
            if(depth != 0){
                active_supply = bigInt(object['ipfs'].token_exchange_liquidity_total_supply).add(active_supply)
            }
        }
        return active_supply
    }

    calculate_active_mint_limit(selected_object){
        var selected_obj_config = selected_object['data'][1];
        var selected_obj_ratio_config = selected_object['data'][2];
        var mint_limit = selected_obj_config[0]
        var active_block_limit_reduction_proportion = selected_obj_ratio_config[6]

        var active_mint_limit =  ((active_block_limit_reduction_proportion / 10**18) * mint_limit).toLocaleString('fullwide', {useGrouping:false})
        return bigInt(active_mint_limit)

    }

    render_buy_token_uis(selected_object){
        // var selected_item = this.props.selected_spend_item
        // var selected_object = this.get_exchange_tokens(5)[selected_item]
        var buy_tokens = [].concat(selected_object['data'][3])
        var buy_amounts = [].concat(selected_object['exchanges_balances'])
        var buy_depths = [].concat(selected_object['data'][5])
        return(
            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px'}}>
                <div style={{ 'padding': '0px 0px 0px 0px', 'margin':'0px'}}>
                    {buy_tokens.map((item, index) => (
                        <div style={{'padding': '1px'}} onClick={() => this.props.view_number({'title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[selected_object['e5']+item], 'number':buy_amounts[index], 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item]})}>
                            {this.render_detail_item('2', {'style':'l','title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[selected_object['e5']+item], 'subtitle':this.format_power_figure(buy_amounts[index]), 'barwidth':this.calculate_bar_width(buy_amounts[index]), 'number':this.format_account_balance_figure(buy_amounts[index]), 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item]})}
                        </div>
                    ))}
                </div>
            </div>
            
        )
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







    render_proportion_ratio_chart(selected_object){
        var proportion_ratio_events = selected_object['proportion_ratio_data']
        if(proportion_ratio_events.length != 0){
            const datapoints1 = this.get_proportion_ratio_data_points(proportion_ratio_events)
            var spend_type = selected_object['data'][0][3/* <3>token_type */] == 3 ? this.props.app_state.loc['3078']/* END */: this.props.app_state.loc['3079']/* SPEND */
            var symbol = selected_object['ipfs'] == null ? ''+spend_type : selected_object['ipfs'].entered_symbol_text
            const datapoints2 = this.get_mint_limit_data_points(proportion_ratio_events, selected_object['data'][1][0/* mint_limit */], symbol)
            return(
                <div>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2602b']/* 'Inverse Demand Pressure' */, 'details':this.props.app_state.loc['2602c']/* 'Chart containing the inverse demand pressure over time.' */, 'size':'l'})}
                    {this.render_detail_item('6', {'dataPoints':datapoints1.dps, 'start_time':datapoints1.starting_time, /* 'interval':this.get_interval_for_proportion_ratio_chart(proportion_ratio_events) */})}
                    <div style={{height: 10}}/>
                    <Tags font={this.props.app_state.font} page_tags_object={this.state.block_limit_chart_tags_object} tag_size={'l'} when_tags_updated={this.when_block_limit_chart_tags_objectt_updated.bind(this)} theme={this.props.theme}/>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2578']/* Y-Axis: Proportion' */, 'details':this.props.app_state.loc['1461']/* 'X-Axis: Time' */, 'size':'s'})}

                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2602d']/* 'Mint Limit Levels.' */, 'details':this.props.app_state.loc['2602e']/* 'Chart containing the mint limit over time.' */, 'size':'l'})}
                    {this.render_detail_item('6', {'dataPoints':datapoints2.dps, 'start_time':datapoints2.starting_time, 'scale':datapoints2.scale})}
                    <div style={{height: 10}}/>
                    <Tags font={this.props.app_state.font} page_tags_object={this.state.mint_limit_chart_tags_object} tag_size={'l'} when_tags_updated={this.when_mint_limit_chart_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2602f']/* Y-Axis: Mint Limit' */, 'details':this.props.app_state.loc['1461']/* 'X-Axis: Time' */, 'size':'s'})}
                </div>
            )
        }
    }

    when_mint_limit_chart_tags_object_updated(tag_obj){
        this.setState({mint_limit_chart_tags_object: tag_obj})
    }

    get_proportion_ratio_data_points(event_data){
        var events = this.filter_proportion_ratio_events(event_data);
        var data = []
        for(var i=0; i<events.length; i++){
            data.push((Math.round(events[i].returnValues.p2/10**18) * 100))

            if(i==events.length-1){
                var diff = Date.now()/1000 - events[i].returnValues.p5
                for(var t=0; t<diff; t+=60){
                    data.push(data[data.length-1])      
                }
            }
            else{
                var diff = events[i+1].returnValues.p5 - events[i].returnValues.p5
                for(var t=0; t<diff; t+=60){
                    data.push(data[data.length-1])      
                }
            }
            
        }


        var xVal = 1, yVal = 0;
        var dps = [];
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;
        // var noOfDps = data.length
        for(var i = 0; i < noOfDps; i++) {
            yVal = data[factor * xVal]
            // yVal = data[i]
            if(yVal != null){
                if(i%(Math.round(noOfDps/3)) == 0 && i != 0){
                    dps.push({x: xVal,y: yVal, indexLabel: ""+yVal+"%"});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            }
            
        }

        const chart_starting_time = events.length == 0 ? null : events[0].returnValues.p5*1000

        return { dps, starting_time: chart_starting_time }
    }

    get_mint_limit_data_points(event_data, mint_limit, token_name){
        var events = this.filter_proportion_ratio_events2(event_data);
        var data = []
        var largest_number = bigInt(0)
        for(var i=0; i<events.length; i++){
            var value = bigInt(Math.round(events[i].returnValues.p2/10**18) * 100).multiply(mint_limit).divide(100)
            data.push(value)
            if(largest_number.lesser(value)) largest_number = value;

            if(i==events.length-1){
                var diff = Date.now()/1000 - events[i].returnValues.p5
                for(var t=0; t<diff; t+=60){
                    data.push(data[data.length-1])      
                }
            }
            else{
                var diff = events[i+1].returnValues.p5 - events[i].returnValues.p5
                for(var t=0; t<diff; t+=60){
                    data.push(data[data.length-1])      
                }
            }
            
        }


        var xVal = 1, yVal = 0;
        var dps = [];
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;
        // var noOfDps = data.length
        for(var i = 0; i < noOfDps; i++) {
            if(largest_number == 0) yVal = 0;
            else yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest_number));
            
            var indicator = data[factor * xVal] > 1000 ? this.format_account_balance_figure(data[factor * xVal]) : data[factor * xVal]
            var final_indicator = '$ %'.replace('$', indicator).replace('%', token_name)
            if(yVal != null && data[factor * xVal] != null){
                if(i == 23 || i == 72){
                    dps.push({x: xVal,y: yVal, indexLabel: ""+final_indicator});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            }
            
        }

        // console.log('get_mint_limit_data_points', 'dps', dps)

        const chart_starting_time = events.length == 0 ? null : events[0].returnValues.p5*1000
        const scale = bigInt(largest_number).divide(100) == 0 ? 1 : bigInt(largest_number).divide(100)
        return { dps, starting_time: chart_starting_time, scale }
    }

    get_proportion_ratio_interval_figure(events){
        var data = []
        events.forEach(event => {
            data.push((Math.round(event.returnValues.p2/10**18) * 100))
        });
        var largest = Math.max.apply(Math, data);
        return largest
    }

    get_interval_for_proportion_ratio_chart(events){
        if(events.length == 0) return 110
        return this.get_proportion_ratio_interval_figure(this.filter_proportion_ratio_events(events)) + 10
    }

    get_lowest_proportion_ratio_figure(events){
        var data = []
        events.forEach(event => {
            data.push(Math.round(event.returnValues.p2/10**18) *100)
        });
        var largest = Math.min.apply(Math, data);
        return largest
    }

    filter_proportion_ratio_events(events, selected_item){
        var selected_item = this.get_selected_item(this.state.block_limit_chart_tags_object, this.state.block_limit_chart_tags_object['i'].active)

        var filter_value = 60*60
        if(selected_item == '1h'){
            filter_value = 60*60
        }
        else if(selected_item == '24h'){
            filter_value = 60*60*24
        }
        else if(selected_item == '7d'){
            filter_value = 60*60*24*7
        }
        else if(selected_item == '30d'){
            filter_value = 60*60*24*30
        }
        else if(selected_item == '6mo'){
            filter_value = 60*60*24*30*6
        }
        else if(selected_item == this.props.app_state.loc['1416']/* 'all-time' */){
            filter_value = 10**10
        }
        var data = []
        var cutoff_time = Date.now()/1000 - filter_value
        events.forEach(event => {
            if(event.returnValues.p5 > cutoff_time){
                data.push(event)
            }
        });

        return data
    }

    filter_proportion_ratio_events2(events, selected_item){
        var selected_item = this.get_selected_item(this.state.mint_limit_chart_tags_object, this.state.mint_limit_chart_tags_object['i'].active)

        var filter_value = 60*60
        if(selected_item == '1h'){
            filter_value = 60*60
        }
        else if(selected_item == '24h'){
            filter_value = 60*60*24
        }
        else if(selected_item == '7d'){
            filter_value = 60*60*24*7
        }
        else if(selected_item == '30d'){
            filter_value = 60*60*24*30
        }
        else if(selected_item == '6mo'){
            filter_value = 60*60*24*30*6
        }
        else if(selected_item == this.props.app_state.loc['1416']/* 'all-time' */){
            filter_value = 10**10
        }
        var data = []
        var cutoff_time = Date.now()/1000 - filter_value
        events.forEach(event => {
            if(event.returnValues.p5 > cutoff_time){
                data.push(event)
            }
        });

        return data
    }


    get_image_from_file(ecid){
        if(!ecid.startsWith('image')) return ecid
        var ecid_obj = this.get_cid_split(ecid)
        if(this.props.app_state.uploaded_data[ecid_obj['filetype']] == null) return
        var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
        if(data == null) return
return data['data']
    }

    get_cid_split(ecid){
        var split_cid_array = ecid.split('_');
        var filetype = split_cid_array[0]
        var cid_with_storage = split_cid_array[1]
        var cid = cid_with_storage
        var storage = 'ch'
        if(cid_with_storage.includes('.')){
            var split_cid_array2 = cid_with_storage.split('.')
            cid = split_cid_array2[0]
            storage = split_cid_array2[1]
        }

        return{'filetype':filetype, 'cid':cid, 'storage':storage, 'full':ecid}
    }






    show_24_hour_volume_data(selected_object, symbol){
        var exchange_ratio_events = selected_object['exchange_ratio_data']
        if(exchange_ratio_events.length != 0){
            var average_volume = this.get_average_trading_volume(exchange_ratio_events)
            var selected_item = this.get_selected_item(this.state.trading_volume_chart_tags_object, this.props.app_state.loc['2447u']/* 'filter-time' */)
            var selected_chart_item_type = this.get_selected_item(this.state.y_aggregate_chart_tags_object, this.props.app_state.loc['2447v']/* 'chart-type' */) == this.props.app_state.loc['2447w']/* 'linear' */ ? 'linear': 'logarithmic';
            const datapoints1 = this.get_trading_volume_data_points(exchange_ratio_events, selected_object)
            return(
                <div>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2447i']/* 'Trading Volume' */, 'details':this.props.app_state.loc['2388']/* 'Chart containing the trading volume of ' */+ symbol+this.props.app_state.loc['2389']/* ' over time.' */, 'size':'l'})}

                    {this.render_detail_item('6', {'dataPoints':datapoints1.dps, 'start_time':datapoints1.starting_time, 'hide_label': false, 'scale':datapoints1.scale, 'type':selected_chart_item_type})}
                    <div style={{height: 10}}/>

                    <Tags font={this.props.app_state.font} page_tags_object={this.state.trading_volume_chart_tags_object} tag_size={'l'} when_tags_updated={this.when_trading_volume_chart_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2447k']/* 'Y-Axis: Volume' */, 'details':this.props.app_state.loc['2391']/* 'X-Axis: Time' */, 'size':'s'})}

                    <div style={{height:10}}/>
                    <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':selected_item+' '+this.props.app_state.loc['2447l']/* 'trading volume average.' */, 'number':average_volume, 'relativepower':symbol})}>
                        {this.render_detail_item('2', { 'style':'l', 'title':selected_item+' '+this.props.app_state.loc['2447l']/* 'trading volume average.' */, 'subtitle':this.format_power_figure(average_volume), 'barwidth':this.calculate_bar_width(average_volume), 'number':this.format_account_balance_figure(average_volume), 'barcolor':'', 'relativepower':symbol, })}
                    </div>
                </div>
            )
        }
    }

    when_trading_volume_chart_tags_object_updated(tag_obj){
        this.setState({trading_volume_chart_tags_object: tag_obj})
    }

    get_trading_volume_data_points(event_data, selected_object){
        var events = this.filter_exchange_ratio_events2(event_data, this.state.trading_volume_chart_tags_object, false);
        var data = []
        var largest_number = bigInt(0)
        for(var i=0; i<events.length; i++){
            var amount = events[i].returnValues.p8/* amount */
            data.push(amount)
            if(largest_number.lesser(amount)) largest_number = bigInt(amount)

            if(i==events.length-1){
                var diff = Date.now()/1000 - events[i].returnValues.p9
                for(var t=0; t<diff; t+=(61*2650)){
                    data.push(data[data.length-1])      
                }
            }
            else{
                var diff = events[i+1].returnValues.p9 - events[i].returnValues.p9
                for(var t=0; t<diff; t+=(61*2650)){
                    data.push(data[data.length-1])      
                }
            }  
        }

        var xVal = 1, yVal = 0;
        var dps = [];
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;

        var recorded = false;
        for(var i = 0; i < noOfDps; i++) {
            if(largest_number == 0) yVal = 0
            else yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest_number))
            
            if(yVal != null && data[factor * xVal] != null){
                if(i%(Math.round(noOfDps/5)) == 0 && i != 0 && !recorded){
                    // recorded = true
                    var label = ""+this.format_account_balance_figure(data[factor * xVal])
                    dps.push({x: xVal,y: yVal, indexLabel: label});
                }else{
                    dps.push({x: xVal, y: yVal});
                }
                xVal++;
            }
        }

        const chart_starting_time = events.length == 0 ? null : events[0].returnValues.p9*1000
        const scale = bigInt(largest_number).divide(100) == 0 ? 1 : bigInt(largest_number).divide(100)

        return { dps, starting_time: chart_starting_time, scale }
    }

    get_trading_volume_interval_figure(events){
        var data = []
        events.forEach(event => {
            data.push(bigInt(event.returnValues.p8/* amount */))
        });
        var largest = Math.max.apply(Math, data);
        return largest
    }

    get_average_trading_volume(event_data){
        var events = this.filter_exchange_ratio_events2(event_data, this.state.trading_volume_chart_tags_object, false);
        if(events.length == 0) return bigInt(0)
        var total = bigInt(0)
        events.forEach(event => {
            total = total.plus(bigInt(event.returnValues.p8/* amount */))
        });
        const first_event_time = events[0].returnValues.p9/* timestamp */
        const last_event_time = events[events.length-1].returnValues.p9/* timestamp */
        const denominator = last_event_time == first_event_time ? 1 : Math.round((last_event_time - first_event_time) / (60*60*24))
        if(denominator == 0) return total.divide(1)
        return total.divide(denominator)
    }

    filter_exchange_ratio_events(events, tags, add_if_empty){
        var selected_item = this.get_selected_item(tags, 'e')

        var filter_value = 60*60
        if(selected_item == '1h'){
            filter_value = 60*60
        }
        else if(selected_item == '24h'){
            filter_value = 60*60*24
        }
        else if(selected_item == '7d'){
            filter_value = 60*60*24*7
        }
        else if(selected_item == '30d'){
            filter_value = 60*60*24*30
        }
        else if(selected_item == '6mo'){
            filter_value = 60*60*24*30*6
        }
        else if(selected_item == this.props.app_state.loc['1416']/* 'all-time' */){
            filter_value = 10**10
        }
        var data = []
        var cutoff_time = Date.now()/1000 - filter_value
        events.forEach(event => {
            if(event.returnValues.p9 > cutoff_time){
                data.push(event)
            }
        });

        if(data.length == 0 && events.length != 0 && add_if_empty == true){
            data.push(events[events.length-1])
        }

        return data
    }

    filter_exchange_ratio_events2(events, tags, add_if_empty){
        var selected_item = this.get_selected_item(tags, this.props.app_state.loc['2447u']/* 'filter-time' */)

        var filter_value = 60*60
        if(selected_item == '1h'){
            filter_value = 60*60
        }
        else if(selected_item == '24h'){
            filter_value = 60*60*24
        }
        else if(selected_item == '7d'){
            filter_value = 60*60*24*7
        }
        else if(selected_item == '30d'){
            filter_value = 60*60*24*30
        }
        else if(selected_item == '6mo'){
            filter_value = 60*60*24*30*6
        }
        else if(selected_item == this.props.app_state.loc['1416']/* 'all-time' */){
            filter_value = 10**10
        }
        var data = []
        var cutoff_time = Date.now()/1000 - filter_value
        events.forEach(event => {
            if(event.returnValues.p9 > cutoff_time){
                data.push(event)
            }
        });

        if(data.length == 0 && events.length != 0 && add_if_empty == true){
            data.push(events[events.length-1])
        }

        return data
    }










    show_total_supply_chart(item, selected_object, symbol){
        // var selected_object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        var total_supply = selected_object['data'][2][2]
        var proportion_ratio_events = selected_object['exchange_ratio_data']
        var amount = total_supply
        var is_end_token = false
        var token_ipfs = selected_object['ipfs']
        if(token_ipfs != null) {
            var depth = token_ipfs.default_depth == null ? 0 : token_ipfs.default_depth
            if(depth != 0) is_end_token = true
        }
        if(proportion_ratio_events.length >= 5 && !is_end_token){
            const datapoints1 = this.get_total_supply_data_points(proportion_ratio_events)
            return(
                <div>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2580']/* Total Supply' */, 'details':this.props.app_state.loc['2397']/* `Chart containing the total supply of ` */ +symbol+this.props.app_state.loc['2389']/* ` over time.` */, 'size':'l'})}
                    {this.render_detail_item('6', {'dataPoints':datapoints1.dps, 'start_time':datapoints1.starting_time, 'hide_label':false, 'scale':datapoints1.scale})}
                    <div style={{height: 10}}/>
                    {/* <Tags font={this.props.app_state.font} page_tags_object={this.state.total_supply_chart_tags_object} tag_size={'l'} when_tags_updated={this.when_total_supply_chart_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    <div style={{height: 10}}/> */}
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2581']/* 'Y-Axis: Total Supply' */, 'details':this.props.app_state.loc['2391']/* 'X-Axis: Time' */, 'size':'s'})}
                </div>
            )
        }
        
    }

    get_total_supply_data_points(events){
        // var events = this.filter_proportion_ratio_events(event_data);
        var data = []
        var data_time_mapping = {}
        try{
            for(var i=0; i<events.length; i++){
                data.push(bigInt(events[i].returnValues.p4))
                data_time_mapping[data.length-1] = events[i].returnValues.p9

                if(i==events.length-1){
                    var diff = Date.now()/1000 - events[i].returnValues.p9
                    var t_diff = parseInt(events[i].returnValues.p9)+0;
                    for(var t=0; t<diff; t+=(60*100)){
                        data.push(data[data.length-1])  
                        t_diff+=(60*100)
                        data_time_mapping[data.length-1] = t_diff    
                    }
                }
                else{
                    var diff = events[i+1].returnValues.p9 - events[i].returnValues.p9
                    var t_diff = parseInt(events[i].returnValues.p9)+0;
                    for(var t=0; t<diff; t+=(60*100)){
                        data.push(data[data.length-1]) 
                        t_diff+=(60*100)
                        data_time_mapping[data.length-1] = t_diff     
                    }
                }
                
            }
        }catch(e){

        }
        

        const slice_pos = Math.floor(data.length * this.props.app_state.graph_slice_proportion)
        data = data.slice(slice_pos)
        const chart_starting_time = data_time_mapping[slice_pos] * 1000


        var xVal = 1, yVal = 0;
        var dps = [];
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;
        // var noOfDps = data.length
        var largest_number = this.get_total_supply_interval_figure(events)
        for(var i = 0; i < noOfDps; i++) {
            yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest_number))
            // yVal = data[factor * xVal]
            // yVal = data[i]
            if(yVal != null && data[factor * xVal] != null){
                if(i == 35 || i == 72){
                //if(i%(Math.round(noOfDps/2)) == 0 && i != 0){
                    dps.push({x: xVal,y: yVal, indexLabel: ""+this.format_account_balance_figure(data[factor * xVal])});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            }
            
        }

        const scale = bigInt(largest_number).divide(100) == 0 ? 1 : bigInt(largest_number).divide(100)
        return { dps, starting_time: chart_starting_time, scale }
    }

    get_total_supply_interval_figure(events){
        var data = []
        events.forEach(event => {
            data.push(bigInt(event.returnValues.p4))
        });
        var largest = Math.max.apply(Math, data);
        return largest
    }

    get_lowest_total_supply_figure(events){
        var data = []
        events.forEach(event => {
            data.push(bigInt(event.returnValues.p4))
        });
        var largest = Math.min.apply(Math, data);
        return largest
    }





    show_transaction_count_chart(selected_object, symbol){
        var exchange_ratio_events = selected_object['exchange_ratio_data']
        var is_end_token = false
        var token_ipfs = selected_object['ipfs']
        if(token_ipfs != null) {
            var depth = token_ipfs.default_depth == null ? 0 : token_ipfs.default_depth
            if(depth != 0) is_end_token = true
        }
        if(exchange_ratio_events.length > 10 && !is_end_token){
            const datapoints1 = this.get_transaction_count_data_points(exchange_ratio_events)
            return(
                <div>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2582']/* Total Transactions' */, 'details':this.props.app_state.loc['2583']/* `Chart containing the total number of buy/sell transactions over time.` */, 'size':'l'})}
                    {this.render_detail_item('6', {'dataPoints':datapoints1.dps, 'start_time':datapoints1.starting_time})}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2584']/* 'Y-Axis: Total Transactions' */, 'details':this.props.app_state.loc['2585']/* 'X-Axis: Time' */, 'size':'s'})}

                    {this.render_detail_item('0')}
                </div>
            )
        }
    }

    get_transaction_count_data_points(events){
        var data = []
        var data_time_mapping = {}
        try{
            for(var i=0; i<events.length; i++){
                if(i==0){
                    data.push(1)
                }
                else{
                    data.push(parseInt(data[data.length-1]) + (1))
                }
                data_time_mapping[data.length-1] = events[i].returnValues.p9

                if(i==events.length-1){
                    var diff = Date.now()/1000 - events[i].returnValues.p9
                    var t_diff = parseInt(events[i].returnValues.p9)+0;
                    for(var t=0; t<diff; t+=(60*100)){
                        data.push(data[data.length-1]) 
                        t_diff+=(60*100)
                        data_time_mapping[data.length-1] = t_diff     
                    }
                }
                else{
                    var diff = events[i+1].returnValues.p9 - events[i].returnValues.p9
                    var t_diff = parseInt(events[i].returnValues.p9)+0;
                    for(var t=0; t<diff; t+=(60*100)){
                        data.push(data[data.length-1])  
                        t_diff+=(60*100)
                        data_time_mapping[data.length-1] = t_diff    
                    }
                }
                
            }
        }catch(e){

        }
        

        const slice_pos = Math.floor(data.length * this.props.app_state.graph_slice_proportion)
        data = data.slice(slice_pos)
        const chart_starting_time = data_time_mapping[slice_pos] * 1000

        var xVal = 1, yVal = 0;
        var dps = [];
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;
        // var noOfDps = data.length
        for(var i = 0; i < noOfDps; i++) {
            yVal = data[factor * xVal]
            // yVal = data[i]
            if(yVal != null){
                if(i%(Math.round(noOfDps/3)) == 0 && i != 0){
                    dps.push({x: xVal,y: yVal, indexLabel: ""+this.format_account_balance_figure(yVal)});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            }
            
        }


        return { dps, starting_time: chart_starting_time }
    }

    get_transaction_count_interval_figure(events){
        return events.length
    }

    get_lowest_transaction_count_figure(events){
        var data = []
        events.forEach(event => {
            data.push(bigInt(event.returnValues.p3))
        });
        var largest = Math.min.apply(Math, data);
        return largest
    }




    show_mint_buy_traffic_chart(selected_object, symbol){
        var proportion_ratio_events = selected_object['proportion_ratio_data']
        var is_end_token = false
        var token_ipfs = selected_object['ipfs']
        if(token_ipfs != null) {
            var depth = token_ipfs.default_depth == null ? 0 : token_ipfs.default_depth
            if(depth != 0) is_end_token = true
        }
        if(proportion_ratio_events.length > 10 && !is_end_token){
            const datapoints1 = this.get_mint_buy_traffic_points(proportion_ratio_events.reverse(), symbol)
            return(
                <div>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2602h']/* Block Mint Volume' */, 'details':this.props.app_state.loc['2602i']/* `Chart containing the amount of $ minted in each block over time.` */.replace('$', symbol), 'size':'l'})}
                    {this.render_detail_item('6', {'dataPoints':datapoints1.dps, 'start_time':datapoints1.starting_time})}
                    <div style={{height: 10}}/>
                    <Tags font={this.props.app_state.font} page_tags_object={this.state.mint_buy_traffic_chart_tags_object} tag_size={'l'} when_tags_updated={this.when_mint_buy_traffic_chart_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2602j']/* 'Y-Axis: Total $' */.replace('$', symbol), 'details':this.props.app_state.loc['2585']/* 'X-Axis: Time' */, 'size':'s'})}
                    {this.render_detail_item('0')}
                </div>
            )
        }
    }

    when_mint_buy_traffic_chart_tags_object_updated(tag_obj){
        this.setState({mint_buy_traffic_chart_tags_object: tag_obj})
    }

    get_mint_buy_traffic_points(proportion_ratio_events, symbol){
        var events = this.filter_proportion_ratio_events3(proportion_ratio_events);
        if(events.length == 0){
            return []
        }
        return this.get_mint_buy_traffic_data_points(events, symbol)
    }

    filter_proportion_ratio_events3(events){
        var selected_item = this.get_selected_item(this.state.mint_buy_traffic_chart_tags_object, this.state.mint_buy_traffic_chart_tags_object['i'].active)

        var filter_value = 60*60
        if(selected_item == '1h'){
            filter_value = 60*60
        }
        else if(selected_item == '24h'){
            filter_value = 60*60*24
        }
        else if(selected_item == '7d'){
            filter_value = 60*60*24*7
        }
        else if(selected_item == '30d'){
            filter_value = 60*60*24*30
        }
        else if(selected_item == '6mo'){
            filter_value = 60*60*24*30*6
        }
        else if(selected_item == this.props.app_state.loc['1416']/* 'all-time' */){
            filter_value = 10**10
        }
        var data = []
        var cutoff_time = Date.now()/1000 - filter_value
        events.forEach(event => {
            if(event.returnValues.p5 > cutoff_time){
                data.push(event)
            }
        });

        return data
    }

    get_mint_buy_traffic_data_points(events, symbol){
        const block_obj = {}
        const block_time_obj = {}
        events.forEach(event => {
            const amount_handled = bigInt(event.returnValues.p3/* tokens_to_receive */)
            const block = parseInt(event.returnValues.p4)
            const time = parseInt(event.returnValues.p5)

            if(block_obj[block] == null){
                block_obj[block] = bigInt(0)
                block_time_obj[block] = time;
            }
            block_obj[block] = bigInt(block_obj[block]).plus(amount_handled);
        });
        const data = []
        const block_datapoints = Object.keys(block_obj)
        for(var i=0; i<block_datapoints.length; i++){
            const amount = block_datapoints[i]
            data.push(amount)

            if(i==block_datapoints.length-1){
                if(data.length > 100){
                    var diff = Date.now()/1000 - block_time_obj[block_datapoints[i]]
                    for(var t=0; t<diff; t+=60*60*3){
                        data.push(data[data.length-1]*0.999)      
                    }
                }
            }
            else{
                var diff = block_time_obj[block_datapoints[i+1]] - block_time_obj[block_datapoints[i]]
                for(var t=0; t<diff; t+=60*60*3){
                    data.push(data[data.length-1]*0.999)      
                }
            }
        }




        var xVal = 1, yVal = 0, original_y_val = 0;
        var dps = [];
        var noOfDps = 100;
        var largest = 0;
        var factor = Math.round(data.length/noOfDps) +1;
        for(var i = 0; i < noOfDps; i++) {
            if(i < 100 && data.length > 200){
                var sum = 0
                var slice = data.slice(factor * xVal, factor * (xVal+1))
                for(var j = 0; j < slice.length; j++) {
                    sum += slice[j]
                }
                var result = isNaN(parseInt(sum / slice.length)) ? 0 : parseInt(sum / slice.length)
                original_y_val = result
                // yVal =  parseInt(bigInt(result).multiply(100).divide(largest))
                yVal = result
            }
            else{
                original_y_val = data[factor * xVal]
                // yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest))
                yVal = data[factor * xVal]
            }
            if(yVal > largest){
                largest = yVal
            }
            var indicator = number_with_commas(original_y_val)+' '+symbol
            if(yVal != null){
                if(i%(Math.round(noOfDps/3)) == 0 && i != 0 && yVal != 0){
                    dps.push({x: xVal,y: yVal, indexLabel:""+indicator});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            } 
        }

        const chart_starting_time = block_datapoints.length == 0 ? 1000*60*60*24 : block_time_obj[block_datapoints[0]] * 1000

        const chart_ending_time = block_datapoints.length == 0 ? Date.now() : block_time_obj[block_datapoints[block_datapoints.length-1]] * 1000

        return { dps, largest, starting_time: chart_starting_time, ending_time: chart_ending_time }
    }
















    render_object_certificates_section(object){
        var he = this.props.height-45

        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                    {this.render_object_certificates_top_title(object)}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                    {this.render_object_item_certificates(object)}
                </div>
            </div>
        )
    }

    render_object_certificates_top_title(object){
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2496']/* 'In ' */+object['id'], 'details':this.props.app_state.loc['2642db']/* 'Storefront Certificates.' */, 'size':'l'})} 
            </div>
        )
    }

    render_object_item_certificates(object){
        var items = this.get_object_certificates(object);
        if(items.length == 0){
            items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto'}}>
                        <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.props.app_state.objects_showcased_certificates[object['e5_id']] == null ? this.render_small_skeleton_object() : this.render_small_empty_object()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }
        return(
            <div style={{}}>
                <div style={{ 'padding': '0px 5px 0px 5px'}}>
                    {items.map((item, index) => (
                        <div style={{'padding': '2px 5px 2px 5px'}}>
                            <div key={index}>
                                {this.render_certificate_item(item, object)}
                            </div>
                        </div> 
                    ))}
                </div>
            </div>
        )
    }

    get_object_certificates(object){
        const e5_id = object['e5_id']
        const listed_certificates = this.props.app_state.objects_showcased_certificates[e5_id] || []
        return listed_certificates
    }

    render_certificate_item(listing, object){
        const listing_depth = listing['ipfs']['depth']
        const listing_token_e5_id = listing['ipfs']['token_e5_id']
        const listing_token_id = listing['ipfs']['token_id']
        const item = this.props.app_state.non_fungible_token_data[listing_token_e5_id]?.[object['e5']+':'+object['id']]?.[listing_depth]
        if(item == null){
            return this.render_small_skeleton_object()
        }
        const token_object = this.props.get_object_by_id_and_type(31/* 31(token_exchange) */, parseInt(listing_token_id), object['e5'])

        const depth = item['depth']
        const depth_data = item['depth_data']
        const ipfs = item['ipfs']
        const event = item['event']
        const time = item['time']
        const model_config = this.get_model_config(depth_data, token_object, time)
        const class_name = model_config['class_name']
        const maximum_supply = model_config['maximum_supply']
        const identifier_text = this.props.app_state.loc['3098be']/* '$ out of &' */.replace('$', depth_data['identifier']).replace('&', maximum_supply)
        const title = identifier_text + ' • '+ class_name
        const details = this.props.app_state.loc['3098y']/* 'Minted on $' */.replace('$', (new Date(time * 1000).toLocaleString()))
        const op = model_config['archived'] == true ? 0.6 : 1.0
        return(
            <div style={{opacity: op}} onClick={() => this.view_acquired_class_item_details(item, token_object, listing)}>
                {this.render_detail_item('3', {'title':title, 'details':details, 'size':'l'})}
            </div>
        )
    }

    get_model_config(depth_data, object, time){
        const certificate_models = object['ipfs'].certificate_models
        var valid_models = []
        Object.keys(certificate_models).forEach(model => {
          if(
            certificate_models[model]['id'] == depth_data['class'] && 
            (certificate_models[model]['base_fee_price_multiplier'] == depth_data['price'] || certificate_models[model]['base_fee_price_multiplier'] == 0) &&
            parseInt(depth_data['start_time']) == Math.floor(parseInt(certificate_models[model]['purchase_start_time']) / 60) &&
            parseInt(depth_data['end_time']) == Math.floor(parseInt(certificate_models[model]['purchase_end_time']) / 60)
        ){
            valid_models.push(certificate_models[model])
          }
        });

        const my_valid_models = valid_models.concat(this.get_model_config_from_archives(depth_data, object))
        return this.filter_valid_models_by_acquired_time(my_valid_models, time)
    }

    get_model_config_from_archives(depth_data, object){
        const certificate_model_history = object['ipfs'].certificate_model_history
        if(certificate_model_history == null) return []
        const valid_models = []
        Object.values(certificate_model_history).forEach(model_config => {
            if(
                (model_config['base_fee_price_multiplier'] == depth_data['price'] || model_config['base_fee_price_multiplier'] == 0) && 
                model_config['maximum_supply'] == depth_data['supply'] &&
                parseInt(depth_data['start_time']) == Math.floor(parseInt(model_config['purchase_start_time']) / 60) &&
                parseInt(depth_data['end_time']) == Math.floor(parseInt(model_config['purchase_end_time']) / 60)
            ){
                valid_models.push(certificate_model_history[model_config]);
            }
        });
        return valid_models
    }

    filter_valid_models_by_acquired_time(valid_models, time){
        if(valid_models.length == 1) return valid_models[0]
        const sorted_models = this.sortByAttributeDescending(valid_models, 'time');
        const filtered_models = sorted_models.filter((model) => {
            return (model['time']/1000 < time)
        })
        if(filtered_models.length == 0) return null
        return filtered_models[0]
    }

    view_acquired_class_item_details(item, object, listing){
        this.props.load_token_certificate_chain(item, object)
        this.props.get_verified_certificate_data(object)
        this.props.fetch_uploaded_files_for_object(item, true)
        this.props.show_dialog_bottomsheet({'item':item, 'object':object, 'view_only': true}, 'view_acquired_certificate_item_details')
    }


    render_small_skeleton_object(){
        const styles = {
            container: {
                position: 'relative',
                width: '100%',
                height: 60,
                borderRadius: '15px',
                overflow: 'hidden',
            },
            skeletonBox: {
                width: '100%',
                height: '100%',
                borderRadius: '15px',
            },
            centerImage: {
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 'auto',
                height: 30,
                objectFit: 'contain',
                opacity: 0.9,
            },
        };
        return(
            <div>
                <SkeletonTheme baseColor={this.props.theme['loading_base_color']} highlightColor={this.props.theme['loading_highlight_color']}>
                    <div style={styles.container}>
                        <Skeleton style={styles.skeletonBox} />
                        <img src={this.props.app_state.theme['letter']} alt="" style={styles.centerImage} />
                    </div>
                </SkeletonTheme>
            </div>
        )
    }















    //----------------------------------------LOGS-----------------------------------------


    render_transfer_logs(object){
        var he = this.props.height - 45
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2407']/* 'In Exchange ' */ + object['id'], 'details': this.props.app_state.loc['2412']/* 'Your Transfer Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_contract_transfer_item_logs(object)}
                </div>
            </div>
        )
    }

    get_item_logs(object, event) {
        if (this.props.app_state.exchange_events[object['id']] == null) {
            return []
        }
        return this.props.app_state.exchange_events[object['id']][event]
    }

    render_contract_transfer_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.get_item_logs(object, 'transfer'))
        if (items.length == 0) {
            items = [0, 1]
            if(this.props.app_state.object_event_loader[object['e5_id']] == true){
                return(
                    <div>
                        {this.render_small_skeleton_object()}
                        <div style={{ height: 5 }} />
                        {this.render_small_skeleton_object()}
                    </div>
                )
            }
            return (
                <div>
                    <div style={{ overflow: 'auto', maxHeight: middle }}>
                        <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                            {items.map((item, index) => (
                                <li style={{ 'padding': '2px 5px 2px 5px' }} onClick={() => console.log()}>
                                    <div style={{ height: 60, width: '100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'padding': '10px 0px 10px 10px',  'display': 'flex', 'align-items': 'center', 'justify-content': 'center' }}>
                                        <div style={{ 'margin': '10px 20px 10px 0px' }}>
                                            <img src={this.props.app_state.theme['letter']} style={{ height: 30, width: 'auto' }} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        } else {
            return (
                <div style={{ }}>
                    {/* <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index} >
                                    {this.render_contract_transfer_event_item(item, object, index)}
                                </div>
                            </li>
                        ))}
                    </ul> */}
                    <Virtuoso
                        style={{ height: middle }}
                        totalCount={items.length}
                        itemContent={(index) => {
                            const item = items[index];
                            return (
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_contract_transfer_item_clicked(index, item, object)}>
                                    {this.render_contract_transfer_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_contract_transfer_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_contract_transfer_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')

        // if (this.state.selected_contract_transfer_event_item == index) {
        //     this.setState({ selected_contract_transfer_event_item: null })
        // } else {
        //     this.setState({ selected_contract_transfer_event_item: index })
        // }
    }

    render_contract_transfer_event_item(item, object, index, full=false){
        var exchange_id = item['event'].returnValues.p1;
        var number = item['event'].returnValues.p4
        var depth = item['event'].returnValues.p7
        number = this.get_actual_number(number, depth)
        var from_to = item['action'] == 'Sent' ? this.props.app_state.loc['2419']/* 'To: ' */+this.get_sender_title_text(item['event'].returnValues.p3, object) : this.props.app_state.loc['2420']/* 'From: ' */+this.get_sender_title_text(item['event'].returnValues.p2, object)
        if (this.state.selected_contract_transfer_event_item == index || full == true) {
            return (
                <div>
                    <div>
                        {this.render_detail_item('3', { 'title': from_to, 'details': this.props.app_state.loc['2421']/* 'Action: ' */+item['action'], 'size': 'l' })}
                    </div>
                    <div style={{ height: 5 }} />

                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+exchange_id], 'number':number, 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[exchange_id]})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title': this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+exchange_id], 'subtitle': this.format_power_figure(number), 'barwidth': this.calculate_bar_width(number), 'number': this.format_account_balance_figure(number), 'barcolor': '', 'relativepower': this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[exchange_id], })}
                    </div>

                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item['event'].returnValues.p5*1000).toLocaleString()),  'details': this.get_time_difference(item['event'].returnValues.p5), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item['event'].returnValues.p6), 'details': this.props.app_state.loc['2206']/* 'Block Number' */, 'size': 'l' })}
                    
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': from_to, 'details': this.format_account_balance_figure(number)+' '+this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[exchange_id], 'size': 'l', 'footer': (new Date(item['event'].returnValues.p5*1000).toLocaleString()+' • '+this.get_time_difference(item['event'].returnValues.p5)) })}
                </div>
            )
        }
    }

    get_sender_title_text(sender, object) {
        if (sender == this.props.app_state.user_account_id[object['e5']]) {
            return this.props.app_state.loc['1694']/* 'You' */
        } else {
            var alias = (this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender] == null ? sender : this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender])
            return alias
        }
    }

    get_actual_number(number, depth){
        if(bigInt(depth).greater(1_000_000)){
            return bigInt(number).toString().toLocaleString('fullwide', {useGrouping:false})
        }
        var p = (bigInt(depth).times(72)).toString().toLocaleString('fullwide', {useGrouping:false})
        var depth_vaule = bigInt(('1e'+p))
        return (bigInt(number).times(depth_vaule)).toString().toLocaleString('fullwide', {useGrouping:false})
    }












    render_updated_proportion_ratio_logs(object){
        var he = this.props.height - 45
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2407']/* 'In Exchange ' */ + object['id'], 'details': this.props.app_state.loc['2586']/* 'Exchange Mint Limit Proportion Ratio Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_proportion_ratio_item_logs(object)}
                </div>
            </div>
        )
    }

    filter_for_my_logs(logs, p, object){
        var me = this.props.app_state.user_account_id[object['e5']] == null ? 1 : this.props.app_state.user_account_id[object['e5']]
        if(me == object['author']){
            return logs
        }else{
            var filtered_logs = []
            logs.forEach(log => {
                var account = log['returnValues'][p]
                if(me == account){
                    filtered_logs.push(log)
                }
            });
            return filtered_logs
        }
    }

    render_proportion_ratio_item_logs(object){
        var middle = this.props.height - 149;
        var items = this.get_item_logs(object, 'proportion_ratio')
        if (items.length == 0) {
            items = [0, 1]
            if(this.props.app_state.object_event_loader[object['e5_id']] == true){
                return(
                    <div>
                        {this.render_small_skeleton_object()}
                        <div style={{ height: 5 }} />
                        {this.render_small_skeleton_object()}
                    </div>
                )
            }
            return (
                <div>
                    <div style={{ overflow: 'auto', maxHeight: middle }}>
                        <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                            {items.map((item, index) => (
                                <li style={{ 'padding': '2px 5px 2px 5px' }} onClick={() => console.log()}>
                                    <div style={{ height: 60, width: '100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'padding': '10px 0px 10px 10px',  'display': 'flex', 'align-items': 'center', 'justify-content': 'center' }}>
                                        <div style={{ 'margin': '10px 20px 10px 0px' }}>
                                            <img src={this.props.app_state.theme['letter']} style={{ height: 30, width: 'auto' }} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        } else {
            return (
                <div style={{  }}>
                    {/* <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index}>
                                    {this.render_proportion_ratio_event_item(item, object, index)}
                                </div>
                            </li>
                        ))}
                    </ul> */}
                    <Virtuoso
                        style={{ height: middle }}
                        totalCount={items.length}
                        itemContent={(index) => {
                            const item = items[index];
                            return (
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_proportion_ratio_item_clicked(index, item, object)}>
                                    {this.render_proportion_ratio_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_proportion_ratio_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_proportion_ratio_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')

        // if (this.state.selected_proportion_ratio_event_item == index) {
        //     this.setState({ selected_proportion_ratio_event_item: null })
        // } else {
        //     this.setState({ selected_proportion_ratio_event_item: index })
        // }
    }

    render_proportion_ratio_event_item(item, object, index, full=false){
        var new_active_limit = item.returnValues.p2
        var tokens_to_receive = item.returnValues.p3
        if (this.state.selected_proportion_ratio_event_item == index || full == true) {
            return (
                <div>
                    <div>
                        {this.render_detail_item('3', { 'title': this.format_proportion(new_active_limit), 'details': this.props.app_state.loc['2588']/* 'Updated Active Limit' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: 5 }} />

                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['2587']/* 'Tokens Received' */, 'number':tokens_to_receive, 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item.returnValues.p1]})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title': this.props.app_state.loc['2587']/* 'Tokens Received' */, 'subtitle': this.format_power_figure(tokens_to_receive), 'barwidth': this.calculate_bar_width(tokens_to_receive), 'number': this.format_account_balance_figure(tokens_to_receive), 'barcolor': '', 'relativepower': this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item.returnValues.p1], })}
                    </div>
                    <div style={{ height: 5 }} />

                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p5*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p5), 'size': 'l' })}
                    <div style={{ height: 2 }}/>

                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p4), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.format_proportion(new_active_limit), 'details': this.props.app_state.loc['2588']/* 'Updated Active Limit' */, 'size': 'l', 'footer': (new Date(item.returnValues.p5*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p5)) })}
                </div>
            )
        }
    }















    render_modify_exchange_logs(object){
        var he = this.props.height - 45
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2407']/* 'In Exchange ' */ + object['id'], 'details': this.props.app_state.loc['2589']/* 'Exchange Modification Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_exchange_modification_item_logs(object)}
                </div>
            </div>
        )
    }

    render_exchange_modification_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.get_item_logs(object, 'modify'))
        if (items.length == 0) {
            items = [0, 1]
            if(this.props.app_state.object_event_loader[object['e5_id']] == true){
                return(
                    <div>
                        {this.render_small_skeleton_object()}
                        <div style={{ height: 5 }} />
                        {this.render_small_skeleton_object()}
                    </div>
                )
            }
            return (
                <div>
                    <div style={{ overflow: 'auto', maxHeight: middle }}>
                        <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                            {items.map((item, index) => (
                                <li style={{ 'padding': '2px 5px 2px 5px' }} onClick={() => console.log()}>
                                    <div style={{ height: 60, width: '100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'padding': '10px 0px 10px 10px',  'display': 'flex', 'align-items': 'center', 'justify-content': 'center' }}>
                                        <div style={{ 'margin': '10px 20px 10px 0px' }}>
                                            <img src={this.props.app_state.theme['letter']} style={{ height: 30, width: 'auto' }} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        } else {
            return (
                <div style={{  }}>
                    {/* <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index} onClick={() => this.when_modify_item_clicked(index)}>
                                    {this.render_modified_exchange_event_item(item, object, index)}
                                </div>
                            </li>
                        ))}
                    </ul> */}
                    <Virtuoso
                        style={{ height: middle }}
                        totalCount={items.length}
                        itemContent={(index) => {
                            const item = items[index];
                            return (
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_modify_item_clicked(index, item, object)}>
                                    {this.render_modified_exchange_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_modify_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_modified_exchange_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')

        // if (this.state.selected_modify_event_item == index) {
        //     this.setState({ selected_modify_event_item: null })
        // } else {
        //     this.setState({ selected_modify_event_item: index })
        // }
    }

    render_modified_exchange_event_item(item, object, index, full=false){
        if (this.state.selected_modify_event_item == index || full == true) {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p2, object), 'details': this.props.app_state.loc['2415']/* 'Modifier' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': this.get_target_identifier(item), 'details': this.props.app_state.loc['2590']/* 'Targeted Modify Item' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.get_value_ui(item, object)}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p6*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p6), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p7), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_target_identifier(item), 'details': this.props.app_state.loc['2590']/* 'Targeted Modify Item' */, 'size': 'l', 'footer': (new Date(item.returnValues.p6*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p6)) })}
                </div>
            )
        }
    }

    get_target_identifier(item) {
        var obj = this.get_contract_modify_details()

        var target_array_pos = item.returnValues.p3
        var target_array_item = item.returnValues.p4

        if(target_array_pos == 4/* exchange_entry_amounts */){
            return 'price'
        }
        var selected_key = ''
        for (let key in obj) {
            if (obj[key]['position'][0] == target_array_pos && obj[key]['position'][1] == target_array_item) {
                selected_key = key
                break;
            }
        }

        return selected_key
    }

    get_value_ui(item, object) {
        var identifier = this.get_target_identifier(item)
        var number = item.returnValues.p5
         
        var target_array_pos = item.returnValues.p3
        var target_array_item = item.returnValues.p4

        var type = identifier == 'price' ? 'number' : this.get_contract_modify_details()[identifier]['picker']
        var exchange = object['data']
        var exchange_id = exchange[3][target_array_item]

        var title = identifier == 'price' ? this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+exchange_id] : identifier

        if (type == 'proportion') {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.format_proportion(number), 'details': this.props.app_state.loc['1881']/* 'proportion' */, 'size': 'l' })}
                </div>
            )
        }
        else if (type == 'time') {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_time_diff(number), 'details': this.props.app_state.loc['1882']/* 'duration' */, 'size': 'l' })}
                </div>
            )
        }
        else if (type == 'number') {
            return (
                <div>
                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':title, 'number':number, 'relativepower':this.props.app_state.loc['1880']/* 'units' */})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title': title, 'subtitle': this.format_power_figure(number), 'barwidth': this.calculate_bar_width(number), 'number': this.format_account_balance_figure(number), 'barcolor': '', 'relativepower': this.props.app_state.loc['1880']/* 'units' */, })}
                    </div>
                </div>
            )
        }
        else if (type == 'tag') {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_tag_selected_item(identifier, number), 'details': this.props.app_state.loc['1883']/* 'value: ' */ + number, 'size': 'l' })}
                </div>
            )
        }
        else if (type == 'id') {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': number, 'details': this.props.app_state.loc['1884']/* 'target ID' */, 'size': 'l' })}
                </div>
            )
        }
    }

    get_tag_selected_item(title, number) {
        var obj = { 'Auto Wait': { 0: 'no', 1: 'yes' }, 'Moderator Modify Privelage': { 1: 'modifiable', 0: 'non-modifiable' }, 'Unlimited Extend Contract Time': { 1: 'enabled', 0: 'disabled' }, 'Bounty Limit Type': { 0: 'relative', 1: 'absolute' }, 'Force Exit Enabled': { 1: 'enabled', 0: 'disabled' }, 'Halving type': { 0: 'fixed', 1: 'spread' }, 'Block Limit Sensitivity': { 1: '1', 2: '2', 3: '3', 4: '4', 5: '5' } }
        
        obj[this.props.app_state.loc['73']]/* 'Auto Wait' */ = {0:'no', 1:'yes'}
        obj[this.props.app_state.loc['75']]/* 'Moderator Modify Privelage' */ = {1:'modifiable', 0:'non-modifiable'} 
        obj[this.props.app_state.loc['76']]/* 'Unlimited Extend Contract Time' */ = {1:'enabled', 0:'disabled'} 
        obj[this.props.app_state.loc['78']]/* 'Bounty Limit Type' */ = {0:'relative', 1:'absolute'}
        obj[this.props.app_state.loc['79']]/* 'Force Exit Enabled' */ = {1:'enabled', 0:'disabled'} 
        obj[this.props.app_state.loc['336']]/* 'Halving type' */ = {0:'fixed', 1:'spread'} 
        obj[this.props.app_state.loc['341']]/* 'Block Limit Sensitivity' */ = {1:'1', 2:'2', 3:'3', 4:'4', 5:'5'}


        return obj[title][number]
    }

    get_contract_modify_details() {
        var obj = {
            'Buy Limit':{'position':[1,0], 'picker':'number', 'powerlimit':63},
            'Trust Fee':{'position':[1,7], 'picker':'proportion', 'powerlimit':9}, 
            'Sell Limit':{'position':[1,11], 'picker':'number', 'powerlimit':63}, 
            'Minimum Time Between Swap':{'position':[1,4], 'picker':'time', 'powerlimit':63}, 
            'Minimum Transactions Between Swap':{'position':[1,2], 'picker':'number', 'powerlimit':63}, 
            'Minimum Blocks Between Swap':{'position':[1,3], 'picker':'number', 'powerlimit':63}, 
            'Minimum Entered Contracts Between Swap':{'position':[1,13], 'picker':'number', 'powerlimit':63}, 
            'Minimum Transactions For First Buy':{'position':[1,17], 'picker':'number', 'powerlimit':63}, 
            'Minimum Entered Contracts For First Buy':{'position':[1,18], 'picker':'number', 'powerlimit':63}, 
            'Block Limit':{'position':[1,1], 'picker':'number', 'powerlimit':63}, 
            'Halving type':{'position':[1,15], 'picker':'tag', 'powerlimit':63}, 
            'Maturity Limit':{'position':[1,16], 'picker':'number', 'powerlimit':63}, 
            'Internal Block Halving Proportion':{'position':[1,5], 'picker':'proportion', 'powerlimit':9}, 
            'Block Limit Reduction Proportion':{'position':[1,6], 'picker':'proportion', 'powerlimit':9}, 
            'Block Reset Limit':{'position':[1,8], 'picker':'number', 'powerlimit':63}, 
            'Block Limit Sensitivity':{'position':[1,12], 'picker':'tag', 'powerlimit':63}, 
            'Exchange Ratio X':{'position':[2,0], 'picker':'number', 'powerlimit':63}, 
            'Exchange Ratio Y':{'position':[2,1], 'picker':'number', 'powerlimit':63},
            'Exchange Authority':{'position':[1,9], 'picker':'number', 'powerlimit':9},
            'Trust Fee Target':{'position':[1,10], 'picker':'number', 'powerlimit':9}
        }

        obj[this.props.app_state.loc['326']]/* 'Buy Limit' */ = {'position':[1,0], 'picker':'number', 'powerlimit':63}
        obj[this.props.app_state.loc['327']]/* 'Trust Fee' */ = {'position':[1,7], 'picker':'proportion', 'powerlimit':9}
        obj[this.props.app_state.loc['328']]/* 'Sell Limit' */ = {'position':[1,11], 'picker':'number', 'powerlimit':63} 
        obj[this.props.app_state.loc['329']]/* 'Minimum Time Between Swap' */ = {'position':[1,4], 'picker':'time', 'powerlimit':63}
        obj[this.props.app_state.loc['330']]/* 'Minimum Transactions Between Swap' */ = {'position':[1,2], 'picker':'number', 'powerlimit':63} 
        obj[this.props.app_state.loc['331']]/* 'Minimum Blocks Between Swap' */ = {'position':[1,3], 'picker':'number', 'powerlimit':63} 
        obj[this.props.app_state.loc['332']]/* 'Minimum Entered Contracts Between Swap' */ = {'position':[1,13], 'picker':'number', 'powerlimit':63} 
        obj[this.props.app_state.loc['333']]/* 'Minimum Transactions For First Buy' */ = {'position':[1,17], 'picker':'number', 'powerlimit':63} 
        obj[this.props.app_state.loc['334']]/* 'Minimum Entered Contracts For First Buy' */ = {'position':[1,18], 'picker':'number', 'powerlimit':63} 
        obj[this.props.app_state.loc['335']]/* 'Block Limit' */ = {'position':[1,1], 'picker':'number', 'powerlimit':63}
        obj[this.props.app_state.loc['336']]/* 'Halving type' */ = {'position':[1,15], 'picker':'tag', 'powerlimit':63}
        obj[this.props.app_state.loc['337']]/* 'Maturity Limit' */ = {'position':[1,16], 'picker':'number', 'powerlimit':63}
        obj[this.props.app_state.loc['338']]/* 'Internal Block Halving Proportion' */ = {'position':[1,5], 'picker':'proportion', 'powerlimit':9} 
        obj[this.props.app_state.loc['339']]/* 'Block Limit Reduction Proportion' */ = {'position':[1,6], 'picker':'proportion', 'powerlimit':9} 
        obj[this.props.app_state.loc['340']]/* 'Block Reset Limit' */ = {'position':[1,8], 'picker':'number', 'powerlimit':63} 
        obj[this.props.app_state.loc['341']]/* 'Block Limit Sensitivity' */ = {'position':[1,12], 'picker':'tag', 'powerlimit':63} 
        obj[this.props.app_state.loc['395']]/* 'Exchange Ratio X' */ = {'position':[2,0], 'picker':'number', 'powerlimit':63} 
        obj[this.props.app_state.loc['396']]/* 'Exchange Ratio Y' */ = {'position':[2,1], 'picker':'number', 'powerlimit':63}
        obj[this.props.app_state.loc['2811']/* Exchange Authority */] = {'position':[1,9], 'picker':'number', 'powerlimit':9}
        obj[this.props.app_state.loc['2812']/* Trust Fee Target */] = {'position':[1,10], 'picker':'number', 'powerlimit':9}

        return obj
    }














    render_exchange_transfers_logs(object){
        var he = this.props.height - 45
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2407']/* 'In Exchange ' */ + object['id'], 'details': this.props.app_state.loc['2591']/* 'Exchange Transfer Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_exchange_transfer_item_logs(object)}
                </div>
            </div>
        )
    }

    render_exchange_transfer_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.get_item_logs(object, 'exchange-transfer'))
        if (items.length == 0) {
            items = [0, 1]
            if(this.props.app_state.object_event_loader[object['e5_id']] == true){
                return(
                    <div>
                        {this.render_small_skeleton_object()}
                        <div style={{ height: 5 }} />
                        {this.render_small_skeleton_object()}
                    </div>
                )
            }
            return (
                <div>
                    <div style={{ overflow: 'auto', maxHeight: middle }}>
                        <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                            {items.map((item, index) => (
                                <li style={{ 'padding': '2px 5px 2px 5px' }} onClick={() => console.log()}>
                                    <div style={{ height: 60, width: '100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'padding': '10px 0px 10px 10px',  'display': 'flex', 'align-items': 'center', 'justify-content': 'center' }}>
                                        <div style={{ 'margin': '10px 20px 10px 0px' }}>
                                            <img src={this.props.app_state.theme['letter']} style={{ height: 30, width: 'auto' }} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        } else {
            return (
                <div style={{  }}>
                    {/* <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index}>
                                    {this.render_exchange_transfer_event_item(item, object, index)}
                                </div>
                            </li>
                        ))}
                    </ul> */}
                    <Virtuoso
                        style={{ height: middle }}
                        totalCount={items.length}
                        itemContent={(index) => {
                            const item = items[index];
                            return (
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_exchange_transfer_item_clicked(index, item, object)}>
                                    {this.render_exchange_transfer_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_exchange_transfer_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_exchange_transfer_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')

        // if (this.state.selected_exchange_transfer_event_item == index) {
        //     this.setState({ selected_exchange_transfer_event_item: null })
        // } else {
        //     this.setState({ selected_exchange_transfer_event_item: index })
        // }
    }

    render_exchange_transfer_event_item(item, object, index, full=false){
        var exchange_id = item['event'].returnValues.p1;
        var number = item['event'].returnValues.p4
        var depth = item['event'].returnValues.p7
        number = this.get_actual_number(number, depth)
        var from_to = item['action'] == 'Sent' ? this.props.app_state.loc['2419']/* 'To: ' */+this.get_sender_title_text(item['event'].returnValues.p3, object) : this.props.app_state.loc['2420']/* 'From: ' */+this.get_sender_title_text(item['event'].returnValues.p2, object)
        if (this.state.selected_exchange_transfer_event_item == index || full == true) {
            return (
                <div>
                    <div>
                        {this.render_detail_item('3', { 'title': from_to, 'details': this.props.app_state.loc['2421']/* 'Action: ' */+item['action'], 'size': 'l' })}
                    </div>
                    <div style={{ height: 5 }} />

                    <div style={{ 'background-color': this.props.theme['card_background_color'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+exchange_id], 'number':number, 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[exchange_id]})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title': this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+exchange_id], 'subtitle': this.format_power_figure(number), 'barwidth': this.calculate_bar_width(number), 'number': this.format_account_balance_figure(number), 'barcolor': '', 'relativepower': this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[exchange_id], })}
                    </div>

                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item['event'].returnValues.p5*1000).toLocaleString()),  'details': this.get_time_difference(item['event'].returnValues.p5), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item['event'].returnValues.p6), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': from_to, 'details': this.format_account_balance_figure(number)+' '+this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[exchange_id], 'size': 'l', 'footer': (new Date(item['event'].returnValues.p5*1000).toLocaleString()+' • '+this.get_time_difference(item['event'].returnValues.p5)) })}
                </div>
            )
        }
    }













    render_update_balance_logs(object){
        var he = this.props.height - 45
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2407']/* 'In Exchange ' */ + object['id'], 'details': this.props.app_state.loc['2592']/* 'Update Balance Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_update_balance_item_logs(object)}
                </div>
            </div>
        )
    }

    render_update_balance_item_logs(object){
        var middle = this.props.height - 149;
        var logs = this.get_item_logs(object, 'update_balance')
        var items = [].concat(this.filter_for_my_logs(logs, 'p2', object))
        if (items.length == 0) {
            items = [0, 1]
            if(this.props.app_state.object_event_loader[object['e5_id']] == true){
                return(
                    <div>
                        {this.render_small_skeleton_object()}
                        <div style={{ height: 5 }} />
                        {this.render_small_skeleton_object()}
                    </div>
                )
            }
            return (
                <div>
                    <div style={{ overflow: 'auto', maxHeight: middle }}>
                        <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                            {items.map((item, index) => (
                                <li style={{ 'padding': '2px 5px 2px 5px' }} onClick={() => console.log()}>
                                    <div style={{ height: 60, width: '100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'padding': '10px 0px 10px 10px',  'display': 'flex', 'align-items': 'center', 'justify-content': 'center' }}>
                                        <div style={{ 'margin': '10px 20px 10px 0px' }}>
                                            <img src={this.props.app_state.theme['letter']} style={{ height: 30, width: 'auto' }} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        } else {
            return (
                <div style={{  }}>
                    {/* <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index} >
                                    {this.render_update_balance_event_item(item, object, index)}
                                </div>
                            </li>
                        ))}
                    </ul> */}
                    <Virtuoso
                        style={{ height: middle }}
                        totalCount={items.length}
                        itemContent={(index) => {
                            const item = items[index];
                            return (
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_update_balance_item_clicked(index, item, object)}>
                                    {this.render_update_balance_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_update_balance_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_update_balance_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')

        // if (this.state.selected_update_balance_event_item == index) {
        //     this.setState({ selected_update_balance_event_item: null })
        // } else {
        //     this.setState({ selected_update_balance_event_item: index })
        // }
    }

    render_update_balance_event_item(item, object, index, full=false){
        var new_balance = item.returnValues.p3
        if (this.state.selected_update_balance_event_item == index || full == true) {
            return (
                <div>
                    <div>
                        {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p2, object)/*  */, 'details': this.props.app_state.loc['2593']/* 'Receiver Account' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: 5 }} />
                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['2422']/* 'New Balance ' */, 'number':new_balance, 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item.returnValues.p1]})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title': this.props.app_state.loc['2422']/* 'New Balance ' */, 'subtitle': this.format_power_figure(new_balance), 'barwidth': this.calculate_bar_width(new_balance), 'number': this.format_account_balance_figure(new_balance), 'barcolor': '', 'relativepower': this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item.returnValues.p1], })}
                    </div>
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p4*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p4), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p5), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p2, object)/*  */, 'details': this.format_account_balance_figure(new_balance)+' '+this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item.returnValues.p1], 'size': 'l', 'footer': (new Date(item.returnValues.p4*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p4)) })}
                </div>
            )
        }
    }














    render_freeze_unfreeze_logs(object){
        var he = this.props.height - 45
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2407']/* 'In Exchange ' */ + object['id'], 'details': this.props.app_state.loc['2594']/* 'Freeze-Unfreeze Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_freeze_unfreeze_item_logs(object)}
                </div>
            </div>
        )
    }


    render_freeze_unfreeze_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.get_item_logs(object, 'freeze_unfreeze'))
        if (items.length == 0) {
            items = [0, 1]
            if(this.props.app_state.object_event_loader[object['e5_id']] == true){
                return(
                    <div>
                        {this.render_small_skeleton_object()}
                        <div style={{ height: 5 }} />
                        {this.render_small_skeleton_object()}
                    </div>
                )
            }
            return (
                <div>
                    <div style={{ overflow: 'auto', maxHeight: middle }}>
                        <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                            {items.map((item, index) => (
                                <li style={{ 'padding': '2px 5px 2px 5px' }} onClick={() => console.log()}>
                                    <div style={{ height: 60, width: '100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'padding': '10px 0px 10px 10px',  'display': 'flex', 'align-items': 'center', 'justify-content': 'center' }}>
                                        <div style={{ 'margin': '10px 20px 10px 0px' }}>
                                            <img src={this.props.app_state.theme['letter']} style={{ height: 30, width: 'auto' }} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        } else {
            return (
                <div style={{  }}>
                    {/* <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index}>
                                    {this.render_freeze_unfreeze_event_item(item, object, index)}
                                </div>
                            </li>
                        ))}
                    </ul> */}
                    <Virtuoso
                        style={{ height: middle }}
                        totalCount={items.length}
                        itemContent={(index) => {
                            const item = items[index];
                            return (
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_freeze_unfreeze_item_clicked(index, item, object)}>
                                    {this.render_freeze_unfreeze_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }


    when_freeze_unfreeze_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_freeze_unfreeze_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')

        // if (this.state.selected_freeze_unfreeze_event_item == index) {
        //     this.setState({ selected_freeze_unfreeze_event_item: null })
        // } else {
        //     this.setState({ selected_freeze_unfreeze_event_item: index })
        // }
    }


    render_freeze_unfreeze_event_item(item, object, index, full=false){
        var freeze_unfreeze_obj = {
            '1':this.props.app_state.loc['2595']/* 'Action: Freeze' */,
            '0':this.props.app_state.loc['2596']/* Action: Unfreeze' */
        }
        var amount = item.returnValues.p5
        var action = freeze_unfreeze_obj[item.returnValues.p2]
        var depth = item.returnValues.p6
        amount = this.get_actual_number(amount, depth)
        if (this.state.selected_freeze_unfreeze_event_item == index || full == true) {
            return (
                <div>
                    <div>
                        {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': action, 'size': 'l' })}
                    </div>
                    <div style={{ height: 5 }} />
                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['2425']/* 'Amount, depth: ' */+depth, 'number':amount, 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item.returnValues.p1]})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title': this.props.app_state.loc['2425']/* 'Amount, depth: ' */+depth, 'subtitle': this.format_power_figure(amount), 'barwidth': this.calculate_bar_width(amount), 'number': this.format_account_balance_figure(amount), 'barcolor': '', 'relativepower': this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item.returnValues.p1], })}
                    </div>
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p4, object), 'details': this.props.app_state.loc['2597']/* 'Authority Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p7*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p7), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p8), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object)+' • '+action, 'details': this.format_account_balance_figure(amount)+' '+this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item.returnValues.p1], 'size': 'l', 'footer': (new Date(item.returnValues.p7*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p7)) })}
                </div>
            )
        }
    }













    render_modify_moderator_logs(object){
        var he = this.props.height - 45
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2440']/* 'In Exchange ' */ + object['id'], 'details': this.props.app_state.loc['2598']/* 'Exchange Modify Moderator Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_modify_moderator_item_logs(object)}
                </div>
            </div>
        )
    }

    get_moderator_item_logs(object, event){
        if (this.props.app_state.moderator_events[object['id']] == null || this.props.app_state.moderator_events[object['id']][event] == null) {
            return []
        }
        return this.props.app_state.moderator_events[object['id']][event]
    }

    render_modify_moderator_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.get_moderator_item_logs(object, 'modify_moderator'))
        if (items.length == 0) {
            items = [0, 1]
            return (
                <div>
                    <div style={{ overflow: 'auto', maxHeight: middle }}>
                        <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                            {items.map((item, index) => (
                                <li style={{ 'padding': '2px 5px 2px 5px' }} onClick={() => console.log()}>
                                    <div style={{ height: 60, width: '100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'padding': '10px 0px 10px 10px',  'display': 'flex', 'align-items': 'center', 'justify-content': 'center' }}>
                                        <div style={{ 'margin': '10px 20px 10px 0px' }}>
                                            <img src={this.props.app_state.theme['letter']} style={{ height: 30, width: 'auto' }} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        } else {
            return (
                <div style={{  }}>
                    {/* <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index} onClick={() => this.when_modify_moderator_item_clicked(index)}>
                                    {this.render_modify_moderator_event_item(item, object, index)}
                                </div>
                            </li>
                        ))}
                    </ul> */}
                    <Virtuoso
                        style={{ height: middle }}
                        totalCount={items.length}
                        itemContent={(index) => {
                            const item = items[index];
                            return (
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_modify_moderator_item_clicked(index, item, object)}>
                                    {this.render_modify_moderator_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_modify_moderator_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_modify_moderator_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')
        // if (this.state.selected_modify_moderator_event_item == index) {
        //     this.setState({ selected_modify_moderator_event_item: null })
        // } else {
        //     this.setState({ selected_modify_moderator_event_item: index })
        // }
    }

    render_modify_moderator_event_item(item, object, index, full=false){
        var authority_val_obj = {
            '0':this.props.app_state.loc['2104']/* 'Not Moderator' */, 
            '1':this.props.app_state.loc['2105']/* 'Moderator' */
        }
        var authority_val = authority_val_obj[item.returnValues.p6]
        if (this.state.selected_modify_moderator_event_item == index || full == true) {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': this.props.app_state.loc['2106']/* 'Targeted Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p4, object), 'details': this.props.app_state.loc['2107']/* 'Moderator Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': authority_val, 'details': this.props.app_state.loc['2108']/* 'Authority value' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p7*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p7), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p8), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': authority_val, 'size': 'l' , 'footer': (new Date(item.returnValues.p7*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p7))})}
                </div>
            )
        }
    }














    render_interactable_checker_logs(object){
        var he = this.props.height - 45
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2407']/* 'In Exchange ' */ + object['id'], 'details': this.props.app_state.loc['2432']/* 'Exchange Access Rights Settings Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_interactable_checker_item_logs(object)}
                </div>
            </div>
        )
    }

    render_interactable_checker_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.get_moderator_item_logs(object, 'enable_interactible'))
        if (items.length == 0) {
            items = [0, 1]
            return (
                <div>
                    <div style={{ overflow: 'auto', maxHeight: middle }}>
                        <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                            {items.map((item, index) => (
                                <li style={{ 'padding': '2px 5px 2px 5px' }} onClick={() => console.log()}>
                                    <div style={{ height: 60, width: '100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'padding': '10px 0px 10px 10px',  'display': 'flex', 'align-items': 'center', 'justify-content': 'center' }}>
                                        <div style={{ 'margin': '10px 20px 10px 0px' }}>
                                            <img src={this.props.app_state.theme['letter']} style={{ height: 30, width: 'auto' }} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        } else {
            return (
                <div style={{  }}>
                    {/* <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index} onClick={() => this.when_interactable_checker_item_clicked(index)}>
                                    {this.render_interactable_checker_event_item(item, object, index)}
                                </div>
                            </li>
                        ))}
                    </ul> */}
                    <Virtuoso
                        style={{ height: middle }}
                        totalCount={items.length}
                        itemContent={(index) => {
                            const item = items[index];
                            return (
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_interactable_checker_item_clicked(index, item, object)}>
                                    {this.render_interactable_checker_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_interactable_checker_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_interactable_checker_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')
        // if (this.state.selected_interactable_checker_event_item == index) {
        //     this.setState({ selected_interactable_checker_event_item: null })
        // } else {
        //     this.setState({ selected_interactable_checker_event_item: index })
        // }
    }

    render_interactable_checker_event_item(item, object, index, full=false){
        var interactable_checker_obj = {'0':this.props.app_state.loc['2433']/* 'Access Rights Disabled(Public)' */,'1':this.props.app_state.loc['2434']/* Access Rights Enabled(Private)' */}
        var interactable_checker = interactable_checker_obj[item.returnValues.p6]
        if (this.state.selected_interactable_checker_event_item == index || full == true) {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': interactable_checker, 'details': this.props.app_state.loc['2435']/* 'Access Rights Status' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p4, object), 'details': this.props.app_state.loc['2436']/* 'Moderator Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p7*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p7), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p8), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': interactable_checker, 'details': this.props.app_state.loc['2435']/* 'Acces Rights Status' */, 'size': 'l', 'footer': (new Date(item.returnValues.p7*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p7)) })}
                </div>
            )
        }
    }











    render_interactable_accounts_logs(object){
        var he = this.props.height - 45
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2407']/* 'In Exchange ' */ + object['id'], 'details': this.props.app_state.loc['2599']/* 'Exchange Account Access Settings Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_interactable_accounts_item_logs(object)}
                </div>
            </div>
        )
    }

    render_interactable_accounts_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.get_moderator_item_logs(object, 'add_interactible'))
        if (items.length == 0) {
            items = [0, 1]
            return (
                <div>
                    <div style={{ overflow: 'auto', maxHeight: middle }}>
                        <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                            {items.map((item, index) => (
                                <li style={{ 'padding': '2px 5px 2px 5px' }} onClick={() => console.log()}>
                                    <div style={{ height: 60, width: '100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'padding': '10px 0px 10px 10px',  'display': 'flex', 'align-items': 'center', 'justify-content': 'center' }}>
                                        <div style={{ 'margin': '10px 20px 10px 0px' }}>
                                            <img src={this.props.app_state.theme['letter']} style={{ height: 30, width: 'auto' }} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        } else {
            return (
                <div style={{  }}>
                    {/* <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index} onClick={() => this.when_interactable_account_item_clicked(index)}>
                                    {this.render_interactable_account_event_item(item, object, index)}
                                </div>
                            </li>
                        ))}
                    </ul> */}
                    <Virtuoso
                        style={{ height: middle }}
                        totalCount={items.length}
                        itemContent={(index) => {
                            const item = items[index];
                            return (
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_interactable_account_item_clicked(index, item, object)}>
                                    {this.render_interactable_account_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_interactable_account_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_interactable_account_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')
        // if (this.state.selected_interactable_account_event_item == index) {
        //     this.setState({ selected_interactable_account_event_item: null })
        // } else {
        //     this.setState({ selected_interactable_account_event_item: index })
        // }
    }

    render_interactable_account_event_item(item, object, index, full=false){
        if (this.state.selected_interactable_account_event_item == index || full == true) {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': this.props.app_state.loc['2600']/* 'Targeted Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p4, object), 'details': this.props.app_state.loc['2601']/* 'Moderator Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />

                    {this.render_detail_item('3', { 'title': this.get_future_time_difference(item.returnValues.p6), 'details': this.props.app_state.loc['159']/* 'Until: ' */+(new Date(item.returnValues.p6*1000)), 'size': 'l' })}
                    <div style={{ height: 5 }} />

                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p7*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p7), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p8), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': this.props.app_state.loc['2600']/* 'Targeted Account' */, 'size': 'l', 'footer': (new Date(item.returnValues.p7*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p7)) })}
                </div>
            )
        }
    }











    render_blocked_accounts_logs(object){
        var he = this.props.height - 45
        // var object = this.get_exchange_tokens(5)[this.props.selected_spend_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2407']/* 'In Exchange ' */ + object['id'], 'details': this.props.app_state.loc['2602']/* 'Exchange  Blocked Account Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_blocked_accounts_item_logs(object)}
                </div>
            </div>
        )
    }

    render_blocked_accounts_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.get_moderator_item_logs(object, 'block_account'))
        if (items.length == 0) {
            items = [0, 1]
            return (
                <div>
                    <div style={{ overflow: 'auto', maxHeight: middle }}>
                        <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                            {items.map((item, index) => (
                                <li style={{ 'padding': '2px 5px 2px 5px' }} onClick={() => console.log()}>
                                    <div style={{ height: 60, width: '100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'padding': '10px 0px 10px 10px',  'display': 'flex', 'align-items': 'center', 'justify-content': 'center' }}>
                                        <div style={{ 'margin': '10px 20px 10px 0px' }}>
                                            <img src={this.props.app_state.theme['letter']} style={{ height: 30, width: 'auto' }} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        } else {
            return (
                <div style={{  }}>
                    {/* <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index} onClick={() => this.when_blocked_account_item_clicked(index)}>
                                    {this.render_blocked_account_event_item(item, object, index)}
                                </div>
                            </li>
                        ))}
                    </ul> */}
                    <Virtuoso
                        style={{ height: middle }}
                        totalCount={items.length}
                        itemContent={(index) => {
                            const item = items[index];
                            return (
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_blocked_account_item_clicked(index, item, object)}>
                                    {this.render_blocked_account_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_blocked_account_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_blocked_account_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')
        // if (this.state.selected_blocked_account_event_item == index) {
        //     this.setState({ selected_blocked_account_event_item: null })
        // } else {
        //     this.setState({ selected_blocked_account_event_item: index })
        // }
    }

    render_blocked_account_event_item(item, object, index, full=false){
        if (this.state.selected_blocked_account_event_item == index || full == true) {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': this.props.app_state.loc['2429']/* 'Targeted Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p4, object), 'details': this.props.app_state.loc['2430']/* 'Moderator Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />

                    {this.render_detail_item('3', { 'title': this.get_future_time_difference(item.returnValues.p6), 'details': this.props.app_state.loc['159']/* 'Until: ' */+(new Date(item.returnValues.p6*1000)), 'size': 'l' })}
                    <div style={{ height: 5 }} />

                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p7*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p7), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p8), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': this.props.app_state.loc['2429']/* 'Targeted Account' */, 'size': 'l', 'footer': (new Date(item.returnValues.p7*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p7)) })}
                </div>
            )
        }
    }




























    get_selected_item(object, option){
        var selected_item = object[option][2][0]
        var picked_item = object[option][1][selected_item];
        return picked_item
    }

    /* renders the specific element in the post or detail object */
    render_detail_item(item_id, object_data){
        var size = this.props.screensize
        var width = size == 'm' ? this.props.app_state.width/2 : this.props.app_state.width
        var uploaded_data = {}
        if(item_id == '3' || item_id == '7' || item_id == '8'|| item_id == '9' || item_id == '11' || item_id == '12' || item_id == '14' || item_id == '2')uploaded_data = this.props.app_state.uploaded_data
        return(
            <div>
                <ViewGroups token_name_thumbnail_directory={this.props.app_state?.token_name_thumbnail_directory} e5s={this.props.app_state?.e5s} uploaded_data={uploaded_data} show_view_iframe_link_bottomsheet={this.props.show_view_iframe_link_bottomsheet.bind(this)} graph_type={this.props.app_state.graph_type} font={this.props.app_state.font} item_id={item_id} object_data={object_data}  theme={this.props.theme} width={width}/>
            </div>
        )

    }

    enabled_disabled(value){
        if(value == 1){
            return 'enabled'
        }
        return 'disabled'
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

    format_proportion(proportion){
        return ((proportion/10**18) * 100)+'%';
    }

    format_exchange_ratio(ratio_x, ratio_y){
        // Calculate the ratio
        const gcd = this.calculateGCD(ratio_x, ratio_y);
        const ratio = `${ratio_x / gcd}:${ratio_y / gcd}`;
        return ratio;
    }

    calculateGCD(a, b) {
        if (b === 0) {
            return a;
        }
        return this.calculateGCD(b, a % b);
    }

    get_number_width(number){
        var last_two_digits = number.toString().slice(0, 1)+'0';
        if(number > 10){
            last_two_digits = number.toString().slice(0, 2);
        }
        return last_two_digits+'%'
    }

    /* gets a formatted time diffrence from now to a given time */
    get_time_difference(time){
        var number_date = Math.round(parseInt(time));
        var now = Math.round(new Date().getTime()/1000);

        var diff = now - number_date;
        return this.get_time_diff(diff)
    }

    get_future_time_difference(time) {
        var number_date = Math.round(parseInt(time));
        var now = Math.round(new Date().getTime() / 1000);

        var diff = number_date - now;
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


}




export default SpendDetailSection;