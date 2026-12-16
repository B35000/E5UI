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
import TextInput from './../components/text_input';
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

class SubscriptionDetailsSection extends Component {
    
    state = {
        selected: 0, navigate_view_subscriptions_list_detail_tags_object: this.get_navigate_view_subscriptions_list_detail_tags(), subscription_payment_search_text: '', subscription_cancellation_search_text:'', typed_search_id:'', searched_account:'0'
    };

    componentDidMount() {
        this.interval = setInterval(() => this.check_for_new_responses_and_messages(), this.props.app_state.details_section_syncy_time);
    }

    componentWillUnmount() {
        clearInterval(this.interval);
    }

    check_for_new_responses_and_messages() {
        if (this.props.selected_subscription_item != null) {
            var object = this.get_item_in_array(this.get_subscription_items(),this.props.selected_subscription_item)
            if(object == null) return;
            this.props.get_subscription_event_data(object['id'], object['e5'])
            this.props.get_moderator_event_data(object['id'], object['e5'])
        }
    }

    get_navigate_view_subscriptions_list_detail_tags(){
        var obj = {
          'i':{
              active:'e', 
          },
          'e':[
              ['xor','',0], ['e',this.props.app_state.loc['2118']/* 'details' */,this.props.app_state.loc['2643']/* '🔎 search' */, 'e.'+this.props.app_state.loc['2119']/* 'e.events' */, 'e.'+this.props.app_state.loc['2120']/* 'e.moderator-events' */, this.props.app_state.loc['2695n']/* 'obligations 🛡️' */, this.props.app_state.loc['2642dc']/* 'operation-certificates 📜' */],[1]
          ],
        }

        obj[this.props.app_state.loc['2119']] = [
            ['xor', 'e', 1], [this.props.app_state.loc['2119']/* 'events' */, this.props.app_state.loc['2121']/* 'transfers' */, this.props.app_state.loc['2644']/* 'payments' */, this.props.app_state.loc['2645']/* 'cancellations' */, this.props.app_state.loc['2646']/* 'collections' */,this.props.app_state.loc['2647']/* 'modifications' */], [1], [1]
        ]
        obj[this.props.app_state.loc['2120']] = [
            ['xor', 'e', 1], [this.props.app_state.loc['2120']/* 'moderator-events' */, this.props.app_state.loc['2066']/* 'modify-moderators' */, this.props.app_state.loc['2067']/* 'interactable-checkers' */, this.props.app_state.loc['2068']/* 'interactable-accounts' */, this.props.app_state.loc['2069']/* 'block-accounts' */], [1], [1]
        ]

        return obj
    }

    render(){
        return(
            <div>
                {this.render_subscription_list_detail()}
            </div>
        )
    }



    render_subscription_list_detail(){
        if(this.props.selected_subscription_item == null){
            return(
                <div>
                    {this.render_empty_detail_object()}
                </div>
            )
        }else{
            return(
                <div>
                    {this.render_subscription_details_section()}
                    <div style={{ width:'100%','padding':'0px 0px 0px 0px','margin':'0px 0px 0px 0px'}}>
                        <Tags ref={c => this.bottom_tags = c} font={this.props.app_state.font} page_tags_object={this.state.navigate_view_subscriptions_list_detail_tags_object} tag_size={'l'} when_tags_updated={this.when_navigate_view_subscriptions_list_detail_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    </div>
                </div>
            )
        }
    }

    async when_navigate_view_subscriptions_list_detail_tags_object_updated(tag_obj){
        this.setState({navigate_view_subscriptions_list_detail_tags_object: tag_obj})
        const selected_item = this.get_selected_item(tag_obj, 'e')
        if(this.load_history == null){
            this.load_history = {'op_certificates':{}, 'events':{}, 'moderators':{}}
        }
        if(selected_item == this.props.app_state.loc['2642dc']/* 'operation-certificates 📜' */){
            const object = this.get_item_in_array(this.get_subscription_items(),this.props.selected_subscription_item)
            if(object == null) return;

            if(this.load_history['op_certificates'][object['e5_id']] != null && Date.now() - this.load_history['op_certificates'][object['e5_id']] < (1000*60)) return;
            this.load_history['op_certificates'][object['e5_id']] = Date.now()

            await this.props.get_objects_showcased_certificates(object)
        }

        if(tag_obj['i'].active == this.props.app_state.loc['2119']/* 'events' */){
            const object = this.get_item_in_array(this.get_subscription_items(),this.props.selected_subscription_item)
            if(object == null) return;

            if(this.load_history['events'][object['e5_id']] != null && Date.now() - this.load_history['events'][object['e5_id']] < (1000*60)) return;
            this.load_history['events'][object['e5_id']] = Date.now()

            await this.props.get_subscription_event_data(object['id'], object['e5'])
        }
        else if(tag_obj['i'].active == this.props.app_state.loc['2120']/* moderator-events */){
            const object = this.get_item_in_array(this.get_subscription_items(),this.props.selected_subscription_item)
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
                    <img src={this.props.app_state.theme['letter']} style={{height:70 ,width:'auto'}} />
                </div>
            </div>
        )
    }

    render_subscription_details_section(show_viewpager=true, stack_page_tags_object_to_use=this.state.navigate_view_subscriptions_list_detail_tags_object){
        var selected_item = this.get_selected_item(stack_page_tags_object_to_use, stack_page_tags_object_to_use['i'].active)
        var object = this.get_item_in_array(this.get_subscription_items(),this.props.selected_subscription_item)
        if(object == null || object['ipfs'] == null){
            return(
                <div>
                    {this.render_empty_detail_object()}
                </div>
            )
        }

        if(this.props.app_state.created_object_full[object['e5_id']] != null){
            Object.assign(object, this.props.app_state.created_object_full[object['e5_id']])
        }
        
        // if(this.props.screensize != 'l' && show_viewpager == true){
        //     return this.render_post_list_group_if_touch_screen(object)
        // }

        if(selected_item == this.props.app_state.loc['2118']/* 'details' */){
            return(
                <div key={selected_item}>
                    {this.render_subscription_main_details_section(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2121']/* 'transfers' */){
            return(
                <div key={selected_item}>
                    {this.render_transfer_logs(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2644']/* 'payments' */){
            return(
                <div key={selected_item}>
                    {this.render_subscription_payment_logs(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2645']/* 'cancellations' */){
            return(
                <div key={selected_item}>
                    {this.render_subscription_cancellations(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2646']/* 'collections' */){
            return(
                <div key={selected_item}>
                    {this.render_subscription_collections(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2647']/* 'modifications' */){
            return(
                <div key={selected_item}>
                    {this.render_modification_events(object)}
                </div>
            )
        }

        else if(selected_item == this.props.app_state.loc['2066']/* 'modify-moderators' */){
            return(
                <div key={selected_item}>
                    {this.render_modify_moderator_logs(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2067']/* 'interactable-checkers' */){
            return(
                <div key={selected_item}>
                    {this.render_interactable_checker_logs(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2068']/* 'interactable-accounts' */){
            return(
                <div key={selected_item}>
                    {this.render_interactable_accounts_logs(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2069']/* 'block-accounts' */){
            return(
                <div key={selected_item}>
                    {this.render_blocked_accounts_logs(object)}
                </div>
            )
        }

        else if(selected_item == this.props.app_state.loc['2643']/* 'search' */){
            return(
                <div key={selected_item}>
                    {this.render_search_ui(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2695n']/* 'obligations 🛡️' */){
            return (
                <div key={selected_item}>
                    {this.render_object_fulfilled_obligations_section(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2642dc']/* 'operation-certificates 📜' */){
            return this.render_object_certificates_section(object)
        }
    }

    render_post_list_group_if_touch_screen(object){
        //['xor','',0], ['e',this.props.app_state.loc['2118']/* 'details' */,this.props.app_state.loc['2643']/* '🔎 search' */, 'e.'+this.props.app_state.loc['2119']/* 'e.events' */, 'e.'+this.props.app_state.loc['2120']/* 'e.moderator-events' */],[1]
        var pos = this.state.navigate_view_subscriptions_list_detail_tags_object['e'][2][0] - 1
        if(this.state.navigate_view_subscriptions_list_detail_tags_object['i'].active == this.props.app_state.loc['2119']/* 'e.events' */){
            pos = 2
        }
        else if(this.state.navigate_view_subscriptions_list_detail_tags_object['i'].active == this.props.app_state.loc['2120']/* 'e.moderator-events' */){
            pos = 3
        }
        const handle_change = (value, return_tag_object=false) => {
            if(return_tag_object == true && this.bottom_tags == null){
                return structuredClone(this.state.navigate_view_subscriptions_list_detail_tags_object);
            }
            const tag_name = this.state.navigate_view_subscriptions_list_detail_tags_object['e'][1][value+1]
            const current_tag_group = this.state.navigate_view_subscriptions_list_detail_tags_object['i'].active 
            const first_tag = this.state.navigate_view_subscriptions_list_detail_tags_object[current_tag_group][1][0]
            
            const clone = structuredClone(this.state.navigate_view_subscriptions_list_detail_tags_object)
            const tag_object_clone = this.bottom_tags.when_tag_button_clicked(0, first_tag, true, clone)
            const tag_object_clone2 = this.bottom_tags.when_tag_button_clicked(value+1, tag_name, true, tag_object_clone)
            if(return_tag_object == true){
                return tag_object_clone2;
            }
            var me = this;
            setTimeout(function() {
                me.setState({navigate_view_subscriptions_list_detail_tags_object: tag_object_clone2})
            }, (1 * 200));
        }
        return(
            <div>
                <ViewPager tag="main">
                    <Frame className="frame">
                        <Track ref={c => this.track = c} viewsToShow={1} currentView={pos} onViewChange={(e) => handle_change(parseInt(e))} className="track">
                            <View className="view">
                                <div>
                                    {this.render_subscription_main_details_section(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_search_ui(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_subscription_details_section(false, handle_change(2, true))}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_subscription_details_section(false, handle_change(3, true))}
                                </div>
                            </View>
                        </Track>
                    </Frame>
                </ViewPager>
            </div>
        )
        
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

    render_subscription_main_details_section(object){
        var background_color = this.props.theme['card_background_color']
        var he = this.props.height-50
        var size = this.props.screensize
        
        var item = this.get_subscription_details_data(object)
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        return(
            <div style={{'background-color': background_color, 'border-radius': '15px','margin':'5px 10px 2px 10px', 'padding':'0px 15px 0px 15px'}}>
                <div style={{ 'overflow-y': 'auto', 'overflow-x': 'hidden', height: he, padding:'0px 0px 0px 0px'}}>
                    <Virtuoso
                        style={{ height: he }}
                        totalCount={29}
                        itemContent={(index) => {
                            return (
                                <div>
                                    {index == 0 && object['hidden'] == true && (
                                        <div>
                                            <div style={{ height: 10 }} />
                                            {this.render_line_loader_if_loading()}
                                           
                                        </div>
                                    )}
                                    {index == 0 && this.render_detail_item('1', item['tags'])}
                                    {index == 1 && (
                                        <div>
                                            <div style={{height: 10}}/>
                                            <div onClick={() => this.copy_id_to_clipboard(object)}>
                                                {this.render_detail_item('3', item['id'])}
                                            </div>
                                        </div>
                                    )}
                                    
                                    {index == 2 && (<div style={{height:10}}/>)}
                                    {index == 2 && this.render_object_views(object)}
                                    {index == 2 && this.show_moderator_note_if_any(object)}
                                    {index == 2 && this.render_post_state(object)}
                                    {index == 3 && this.render_subscription_type(object)}
                                    
                                    {index == 3 && (
                                        <div>
                                            <div onClick={() => this.add_to_contacts2(object)}>
                                                {this.render_detail_item('3', {'title':''+this.get_senders_name(object['event'].returnValues.p3, object), 'details':this.props.app_state.loc['2070']/* 'Author' */, 'size':'l'})}
                                            </div>
                                        </div>
                                    )}
                                    

                                    {index == 4 && object['hidden'] == true && (
                                        <div>
                                            <div style={{ height: 10 }} />
                                            {this.render_detail_item('4', {'text':this.props.app_state.loc['2695k'] /* 'Loading the subscriptions metadata...' */, 'textsize':'13px', 'font':this.props.app_state.font})}
                                        </div>
                                    )}

                                    {index == 5 && (<div style={{height:10}}/>)}
                                    {index == 5 && this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['570']/* 'Access Rights' */, 'title':this.get_access_rights_status(object['access_rights_enabled'])})}

                                    {index == 6 && (
                                        <div>
                                            <div style={{height: 10}}/>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }}>
                                                {this.render_detail_item('2', item['age'])}
                                            </div>
                                        </div>
                                    )}
                                    

                                    {index == 7 && (<div style={{height:10}}/>)}
                                    {index == 7 && this.render_detail_item('3', item['target_authority_id'])}

                                    {index == 8 && (
                                        <div>
                                            <div style={{height: 10}}/>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['minimum_buy_amount']['title'], 'number':item['minimum_buy_amount']['n'], 'relativepower':item['minimum_buy_amount']['relativepower']})}>
                                                {this.render_detail_item('2', item['minimum_buy_amount'])}
                                            </div>
                                        </div>
                                    )}
                                    
                                    {index == 9 && (<div style={{height:10}}/>)}
                                    {index == 9 && this.render_detail_item('3', item['can_cancel_subscription'])}

                                    {index == 10 && (
                                        <div>
                                            <div style={{height: 10}}/>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['maximum_buy_amount']['title'], 'number':item['maximum_buy_amount']['n'], 'relativepower':item['maximum_buy_amount']['relativepower']})}>
                                                {this.render_detail_item('2', item['maximum_buy_amount'])}
                                            </div>
                                        </div>
                                    )}
                                    

                                    {index == 11 && (
                                        <div>
                                            <div style={{height: 10}}/>
                                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':item['minimum_cancellable_balance_amount']['title'], 'number':item['minimum_cancellable_balance_amount']['n'], 'relativepower':item['minimum_cancellable_balance_amount']['relativepower']})}>
                                                {this.render_detail_item('2', item['minimum_cancellable_balance_amount'])}
                                            </div>
                                        </div>
                                    )}
                                    


                                    {index == 12 && (<div style={{height:10}}/>)}
                                    {index == 12 && this.render_detail_item('3', item['time_unit'])}
                                    {index == 13 && (<div style={{height:10}}/>)}
                                    {index == 13 && this.render_detail_item('3', item['subscription_beneficiary'])}

                                    {index == 14 && this.render_detail_item('0')}
                                    {index == 15 && this.render_detail_item('3', item['entry_fees'])}
                                    {index == 15 && (<div style={{height:10}}/>)}
                                    {index == 16 && this.render_buy_token_uis(object['data'][2], object['data'][3], object['data'][4], object)}
                                    {index == 16 && (<div style={{height:10}}/>)}
                                    
                                    {index == 17 && this.render_revoke_author_privelages_event(object)}

                                    {index == 18 && this.render_income_stream_chart(object)}

                                    {index == 19 && this.render_detail_item('0')}

                                    {index == 20 && this.render_detail_item('3', item['payment_amount'])}
                                    {index == 20 && (<div style={{height:10}}/>)}

                                    {index == 21 && this.render_pay_subscription_button(object)}

                                    {index == 22 && this.render_cancel_button(object)}

                                    {index == 23 && this.render_collect_button(object)}

                                    {index == 23 && this.render_fulfil_obligations(object)}

                                    {index == 24 && this.render_auth_modify_button(object)}

                                    {index == 25 && this.render_moderator_button(object)}

                                    {index == 26 && this.render_pin_post_button(object)}

                                    {/* {index == 26 && this.render_auto_stack_subscription_button(object)} */}
                                    
                                    {index == 27 && this.render_detail_item('0')}
                                    {index == 28 && this.render_detail_item('0')}
                                    {index == 28 && (<div style={{height:10}}/>)}
                                </div>
                            );
                        }}
                    />
                </div>
            </div>
        )
    }

    render_subscription_type(object){
        var obj = {
            'audioport':this.props.app_state.loc['600d']/* '🎙️ Audioport Subscription' */,
            'videoport':this.props.app_state.loc['600f']/* '🎞️ Videoport Subscription' */,
            'service':this.props.app_state.loc['600h']/* '💆‍♀️ Service Subscription' */,
            'utility':this.props.app_state.loc['635']/* '🔧 Utility Token' */,
            'access':this.props.app_state.loc['600j']/* '🔐 Access Subscription' */,
            'custom':this.props.app_state.loc['600l']/* '🎨 Custom Subscription' */,
        }
        const title = this.props.app_state.loc['600m']/* 'Subscription Type' */
        const type = object['ipfs'].token_type || 'custom'
        const details = obj[type]
        return(
            <div>
                {this.render_detail_item('3', {'size':'l', 'title':title, 'details':details})}
                <div style={{height:10}}/>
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
                if(object['ipfs'].entered_title_text.includes(keyword_target)){
                    hit_count ++
                }
                else if(this.get_senders_name(object['author'], object) == keyword_target || object['author'] == keyword_target){
                    hit_count++
                }
                else if(object['ipfs'].entered_indexing_tags.includes(keyword_target)){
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
        const country_data = this.props.app_state.country_data
        const object_country = object['ipfs'].device_country
        const country_item_data = country_data.find(e => e.name === object_country)
        if(country_item_data != null){
            var obj = {'g':'🟢', 'r':'🔴', 'b':'🔵', 'y':'🟡', 'o':'🟠', 'p':'🟣'}
            var country_color = obj[country_item_data.color[0]]
            var title = country_item_data.code /* +' '+country_item_data.emoji */
            var details = country_color+' '+country_item_data.call_code
            var channeling_id = object['ipfs'].get_content_channeling_object == null ? 3 : this.get_selected_item2(object['ipfs'].get_content_channeling_object, 'e')
            if(channeling_id == 1){
                return(
                    <div>
                        {this.render_detail_item('3', {'size':'l', 'title':title, 'details':details})}
                        <div style={{height:10}}/>
                    </div>
                )
            }
            else if(channeling_id == 2){
                var text = country_color+' '+object['ipfs'].device_language_setting
                return(
                    <div>
                        {this.render_detail_item('4', {'text':text, 'textsize':'13px', 'font':this.props.app_state.font})}
                        <div style={{height:10}}/>
                    </div>
                )
            }
            else{
                var text = '⚫ '+this.props.app_state.loc['1233']/* 'international' */
                const from = this.props.app_state.performing_translation_indicator[object['e5_id']] != true ? this.props.app_state.loc['a2527cr']/* 'Translated From $' */.replace('$', this.props.app_state.language_data[(object['ipfs']?.device_language_setting || this.props.app_state.loc['a2527cs']/* 'English' */)]?.nativeName || this.props.app_state.loc['a2527cs']/* 'English' */): this.props.app_state.loc['a2527cq']/* '㊗ Translating text...' */
                const footer = this.props.app_state.translation_percentage_data[object['e5_id']] != null ? this.props.app_state.loc['1593nc']/* '$% translated' */.replace('$', (this.props.app_state.translation_percentage_data[object['e5_id']] * 100).toFixed(2)) : null
                return(
                    <div>
                        {this.render_detail_item('4', {'text':text, 'textsize':'13px', 'font':this.props.app_state.font})}
                        {/* {this.render_detail_item('3', {'title':text, 'details':from, 'size':'l', 'footer':footer})} */}
                        <div style={{height:10}}/>
                    </div>
                )
            }
        }
    }

    get_selected_item2(object, option){
        return object[option][2][0]
    }

    render_pay_subscription_button(object){
        if(object['hidden'] == true || object['interactible_hidden'] == true) return;
        return(
            <div>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2648']/* 'Pay Subscription' */, 'details':this.props.app_state.loc['2649']/* 'Pay for the subscription for your account' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_pay_subscription_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2648']/* 'Pay Subscription' */, 'action':''})}
                    </div>
            </div>
        )
    }

    get_senders_name(sender, object){
        // var object = this.get_mail_items()[this.props.selected_mail_item];
        if(sender == this.props.app_state.user_account_id[object['e5']]){
            return this.props.app_state.loc['2785']/* 'You' */
        }else{
            var alias = (this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender] == null ? sender : this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender])
            return alias
        }
    }

    render_auto_stack_subscription_button(object){
        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2695p']/* 'Add subscription to my recurring monthly payments list.' */, 'title':this.props.app_state.loc['2695o']/* '🔁 Auto-Stack Subscription.' */})}
                <div style={{height:10}}/>
                <div onClick={()=> this.when_auto_stack_subscription_clicked(object)}>
                    {this.render_detail_item('5', {'text':this.props.app_state.loc['2695q']/* 'Pin/Add Subscription' */, 'action':''},)}
                </div>
            </div>
        )
    }

    when_auto_stack_subscription_clicked(object){
        this.props.auto_stack_subscription(object)
    }

    render_pin_post_button(object){
        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2650']/* 'Pin the subscription to your feed' */, 'title':this.props.app_state.loc['2651']/* 'Pin Subscription' */})}
                <div style={{height:10}}/>
                <div onClick={()=> this.when_pin_subscription_clicked(object)}>
                    {this.render_detail_item('5', {'text':this.props.app_state.loc['2652']/* 'Pin/Unpin Subscription' */, 'action':''},)}
                </div>
            </div>
        )
    }

    when_pin_subscription_clicked(object){
        this.props.pin_subscription(object)
    }

    render_revoke_author_privelages_event(object){
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        var events = this.get_moderator_item_logs(object, 'revoke_privelages')

        if(events.length != 0){
            return(
                <div>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2653']/* 'Author Moderator Privelages Disabled' */, 'details':this.props.app_state.loc['2654']/* Author of Object is not a Moderator by default' */, 'size':'l'})}
                </div>
            )
        }else{
            return(
                <div>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2655']/* 'Author Moderator Privelages Enabled' */, 'details':this.props.app_state.loc['2656']/* 'Author of Object is a Moderator by default' */, 'size':'l'})}
                </div>
            )
        }
    }

    get_access_rights_status(value){
        if(value == true){
            return 'Enabled'
        }else{
            return 'Disabled'
        }
    }

    open_pay_subscription_ui(object){
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        this.props.open_pay_subscription_ui(object)
    }

    open_cancel_subscription_ui(object){
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        this.props.open_cancel_subscription_ui(object)
    }

    open_collect_subscription_ui(object){
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        this.props.open_collect_subscription_ui(object)
    }
    
    open_modify_subscription_ui(object){
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        this.props.open_modify_subscription_ui(object)
    }

    open_moderator_ui(object){
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        this.props.open_moderator_ui(object)
    }

    render_cancel_button(object){
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        var subscription_config = object['data'][1]
        var minimum_cancellable_balance_amount = subscription_config[4/* minimum_cancellable_balance_amount */]
        // var time_unit = subscription_config[5] == 0 ? 60*53 : subscription_config[5]

        if(object['hidden'] == true || object['interactible_hidden'] == true) return;

        if(subscription_config[2] == 1/* cancellable */ && object['payment'] > bigInt(minimum_cancellable_balance_amount)){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2657']/* 🔙 Cancel Subscription' */, 'details':this.props.app_state.loc['2658']/* 'Cancel your subscription payment and receive your tokens back' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_cancel_subscription_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2657']/* 'Cancel Subscription' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    render_collect_button(object){
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        var subscription_config = object['data'][1]
        var my_account = this.props.app_state.user_account_id[object['e5']]

        if(subscription_config[0] == my_account && subscription_config[2] == 1){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2659']/* '🤲 Collect Subscription' */, 'details':this.props.app_state.loc['2660']/* 'Collect the subscription payments from the subscription account' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_collect_subscription_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2659']/* 'Collect Subscription' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    render_fulfil_obligations(object){
        var my_account = this.props.app_state.user_account_id[object['e5']]

        if(object['moderators'].includes(my_account) || object['event'].returnValues.p3 == my_account){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2695l']/* '🛡️ Fulfill Obligations.' */, 'details':this.props.app_state.loc['2695m']/* 'Fulfill any and all obligations made with this object for the preceding years.' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_fulfil_obligations_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2665']/* 'Perform Action' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    open_fulfil_obligations_ui(object){
        this.props.show_dialog_bottomsheet({'object':object}, 'show_fulfil_obligations_ui')
    }

    render_auth_modify_button(object){
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        var subscription_config = object['data'][1]
        var my_account = this.props.app_state.user_account_id[object['e5']]

        if(subscription_config[0] == my_account){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2661']/* '🛠️ Modify Subscription' */, 'details':this.props.app_state.loc['2662']/* 'Modify the configuration of the subscription.' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_modify_subscription_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2661']/* 'Modify Subscription' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    render_moderator_button(object){
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        var my_account = this.props.app_state.user_account_id[object['e5']]

        if(object['id'] != 5 && (object['moderators'].includes(my_account) || object['event'].returnValues.p3 == my_account)){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2663']/* '👮 Perform Moderator Actions' */, 'details':this.props.app_state.loc['2664']/* 'Set an accounts access rights, moderator privelages or block an account' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_moderator_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2665']/* 'Perform Action' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    render_buy_token_uis(buy_tokens, buy_amounts, buy_depths, object){
        var bt = [].concat(buy_tokens)
        return(
            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }}>
                <div style={{ 'padding': '0px 0px 0px 0px', 'margin':'0px'}}>
                    {bt.map((item, index) => (
                        <div style={{'padding': '1px'}} onClick={() => this.props.view_number({'title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+item], 'number':buy_amounts[index], 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item]})}>
                            {this.render_detail_item('2', {'style':'l','title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+item], 'subtitle':this.format_power_figure(buy_amounts[index]), 'barwidth':this.calculate_bar_width(buy_amounts[index]), 'number':this.format_account_balance_figure(buy_amounts[index]), 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item] })}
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

    get_subscription_details_data(object){
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        var tags = object['ipfs'] == null ? ['Subscription'] : [].concat(object['ipfs'].entered_indexing_tags)
        var title = object['ipfs'] == null ? this.props.app_state.loc['1756']/* 'Subscription ID' */ : object['ipfs'].entered_title_text
        var age = object['event'] == null ? 0 : object['event'].returnValues.p5
        var time = object['event'] == null ? 0 : object['event'].returnValues.p4
        var subscription_config = object['data'][1]
        var can_cancel_subscription = subscription_config[2] == 0 ? this.props.app_state.loc['1827']/* 'non-cancellable' */: this.props.app_state.loc['1828']/* 'cancellable' */
        var time_unit = subscription_config[5] == 0 ? 60*53 : subscription_config[5]
        var subscription_beneficiary = subscription_config[6] == 0 ? subscription_config[0] : subscription_config[6]

        const is_socket_job = object['ipfs'].get_chain_or_indexer_job_object != null ? this.get_selected_item2(object['ipfs'].get_chain_or_indexer_job_object, 'e') == 1 : false

        const title_image = is_socket_job == true ? (this.props.app_state.nitro_album_art[object['event']['nitro_e5_id']] == null ? this.props.app_state.static_assets['empty_image'] : this.props.app_state.nitro_album_art[object['event']['nitro_e5_id']]) : this.props.app_state.e5s[object['e5']].e5_img

        return{
            'tags':{'active_tags':tags, 'index_option':'indexed', 'selected_tags':this.props.app_state.jobs_section_tags,'when_tapped':'select_deselect_tag'},
            'id':{'title':'• '+number_with_commas(object['id']), 'details':title, 'size':'l', 'title_image':title_image, 'border_radius':'0%', 'text_image_border_radius':'6px'},
            
            'age':{ 'style':'l', 'title':this.props.app_state.loc['2206']/* 'Block Number' */, 'subtitle':'age', 'barwidth':this.get_number_width(age), 'number':`${this.format_account_balance_figure(age)}`, 'barcolor':'', 'relativepower':`${this.get_time_difference(time)} `+this.props.app_state.loc['2495']/* ago */, 'number_when_tapped':`${new Date(time*1000).toLocaleDateString(undefined, { weekday: 'short' })} ${(new Date(time*1000).toLocaleString())}`},
            
            'target_authority_id': {'title':this.get_senders_name(subscription_config[0], object), 'details':this.props.app_state.loc['1830']/* 'Authority ID' */, 'size':'l'},
            
            'minimum_buy_amount':{ 'style':'l', 'title':this.props.app_state.loc['1831']/* 'Minimum Buy Amount' */, 'subtitle':this.format_power_figure(subscription_config[1]), 'barwidth':this.get_number_width(subscription_config[1]), 'number':`${this.format_account_balance_figure(subscription_config[1])}`, 'barcolor':'', 'relativepower':this.props.app_state.loc['1832']/* 'time-units' */, 'n':subscription_config[1]},

            'can_cancel_subscription': {'title':can_cancel_subscription, 'details':this.props.app_state.loc['1833']/* 'Subscription Type' */, 'size':'l'},

            'maximum_buy_amount':{ 'style':'l', 'title':this.props.app_state.loc['1834']/* 'Maximum Buy Amount' */, 'subtitle':this.format_power_figure(subscription_config[3]), 'barwidth':this.get_number_width(subscription_config[3]), 'number':`${this.format_account_balance_figure(subscription_config[3])}`, 'barcolor':'', 'relativepower':this.props.app_state.loc['1832']/* 'time-units' */, 'n':subscription_config[3]},

            'minimum_cancellable_balance_amount':{ 'style':'l', 'title':this.props.app_state.loc['1836']/* 'Minimum Cancellable Amount' */, 'subtitle':this.format_power_figure(subscription_config[4]), 'barwidth':this.get_number_width(subscription_config[4]), 'number':`${this.format_account_balance_figure(subscription_config[4])}`, 'barcolor':'', 'relativepower':this.props.app_state.loc['1832']/* 'time-units' */,'n':subscription_config[4] },

            'time_unit': {'title':this.get_time_diff(time_unit), 'details':this.props.app_state.loc['1837']/* 'Time Unit' */, 'size':'l'},

            'payment_amount': {'title':this.get_time_diff(object['payment']), 'details':this.props.app_state.loc['1838']/* 'Remaining Subscription Time' */, 'size':'l'},

            'subscription_beneficiary': {'title':this.get_senders_name(subscription_beneficiary, object), 'details':this.props.app_state.loc['1839']/* 'Subscription Beneficiary' */, 'size':'l'},

            'entry_fees': {'title':this.props.app_state.loc['1840']/* 'Entry Fees' */, 'details':object['data'][2].length+this.props.app_state.loc['1841']/* ' tokens used' */, 'size':'l'},
        }
    }

    get_subscription_items(){
        return this.props.get_subscription_items('')
    }



    

    render_income_stream_chart(object){
        var subscription_config = object['data'][1]
        var my_account = this.props.app_state.user_account_id[object['e5']]
        if(object['author'] != my_account && subscription_config[0] != my_account){
            return;
        }
        var events = object['all_payment_history_events'] == null ? [] : object['all_payment_history_events']
        var modification_events = object['all_subscription_modification_events']
        var income_stream_data_points = object['income_stream_data_points']
        if(events.length > 0 || income_stream_data_points != null){
            var total_payment_data = null
            var total_payment_data_keys = null
            var datapoints = null
            var scale = null
            if(income_stream_data_points != null){
                total_payment_data = income_stream_data_points.total_payment_data
                total_payment_data_keys = Object.keys(total_payment_data)
                datapoints = income_stream_data_points.dps
                scale = income_stream_data_points.scale
            }else{
                var data_point_data = this.get_income_stream_data_points(events, modification_events, object)
                total_payment_data = data_point_data.total_payment_data
                total_payment_data_keys = Object.keys(total_payment_data)
                datapoints = data_point_data.dps
                scale = data_point_data.scale
            }
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2695b']/* Subscription Income Stream' */, 'details':this.props.app_state.loc['2695c']/* `Chart containing the amount of value that has been transfered from maturing subscription payments made in the last week.` */, 'size':'l'})}
                    
                    {this.render_detail_item('6', {'dataPoints':datapoints, 'start_time':Date.now() - (1000*60*60*24*7), 'hide_label':false, 'scale':scale})}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2695a']/* 'Y-Axis: Average Value Transfer' */, 'details':this.props.app_state.loc['2269']/* 'X-Axis: Time' */, 'size':'s'})}
                    <div style={{height: 10}}/>
                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }}>
                        {total_payment_data_keys.map((item, index) => (
                            <div style={{'padding': '1px'}} onClick={() => this.props.view_number({'title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+item], 'number':total_payment_data[item], 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item]})}>
                                {this.render_detail_item('2', {'style':'l','title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+item], 'subtitle':this.format_power_figure(total_payment_data[item]), 'barwidth':this.calculate_bar_width(total_payment_data[item]), 'number':this.format_account_balance_figure(total_payment_data[item]), 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item] })}
                            </div>
                        ))}
                    </div>
                </div>
            )
        }
    }

    get_income_stream_data_points(events, modification_events, object){
        const price_data_snapshots = this.get_price_data_snapshots(modification_events, object)
        var data = []
        var total_payment_data = {}
        const steps = 60*60/* 60 minutes */
        const filter_value = 60*60*24*7
        // const starting_time = parseInt(object['event'].returnValues.p4)/* timestamp */
        const starting_time = Math.floor(Date.now()/1000) - filter_value
        if(this.income_stream_details == null){
            this.income_stream_details = {}
        }

        if(this.income_stream_details[object['e5_id']] != null && (Date.now() - this.income_stream_details[object['e5_id']]['time']) < (1000*60*15) ){
            data = this.income_stream_details[object['e5_id']]['data']
            total_payment_data = this.income_stream_details[object['e5_id']]['total_payment_data']
        }else{
            try{
                const payment_history = {}
                for(var j=0; j<events.length; j++){
                    const time_units_bought = events[j].returnValues.p3/* time_units_paid_for */
                    const paying_account = events[j].returnValues.p2/* sender_acc_id */
                    const paying_time = parseInt(events[j].returnValues.p5/* timestamp */)
                    if(payment_history[paying_account] == null){
                        payment_history[paying_account] = []
                    }
                    const price_snapshot = price_data_snapshots.find(e => (paying_time > e['from'] && paying_time < e['to']))
                    if(price_snapshot != null){
                        const time_unit = price_snapshot['time_unit']
                        const prices_used = price_snapshot['prices']
                        if(payment_history[paying_account].length == 0){
                            const to = bigInt(paying_time).plus((bigInt(time_units_bought).multiply(bigInt(time_unit))))
                            payment_history[paying_account].push({'from':paying_time, 'to':to, 'prices':prices_used})
                        }else{
                            const last_payment_item = payment_history[paying_account][payment_history[paying_account].length -1]
                            if(last_payment_item['to'] > paying_time){
                                //account added to ther existing subscription before expiry
                                const to = bigInt(last_payment_item['to']).plus((bigInt(time_units_bought).multiply(bigInt(time_unit))))
                                
                                payment_history[paying_account].push({'from':paying_time, 'to':to, 'prices':prices_used})
                            }else{
                                // account returned to pay subscription after expiry
                                const to = bigInt(paying_time).plus((bigInt(time_units_bought).multiply(bigInt(time_unit))))
                                payment_history[paying_account].push({'from':paying_time, 'to':to, 'prices':prices_used})
                            }
                        }
                    }
                }
                const time_steps = []
                const steps_to_use = Math.floor((Math.floor(Date.now()/1000) - starting_time) / steps)
                for(var l=0; l<steps_to_use; l++){
                    var start = time_steps.length == 0 ? starting_time + (steps * l) : time_steps[time_steps.length -1]['end_time']+1
                    var end = start + (steps-1)
                    time_steps.push({'start_time':start, 'end_time':end})
                }
                // console.log('income_stream_data_points', 'time_steps', time_steps.length)
                for(var i=0; i<time_steps.length; i++){
                    const focused_step = time_steps[i]
                    const valid_user_keys = Object.entries(payment_history).filter(([key, value]) => {
                            var result = value.filter(function (payment_object) {
                                return (
                                    bigInt(focused_step['start_time']).greaterOrEquals(bigInt(payment_object['from'])) && bigInt(focused_step['start_time']).lesserOrEquals(bigInt(payment_object['to']))
                                )
                            })
                            return result.length > 0
                        }
                    );
                    const price_snapshot = price_data_snapshots.find(e => ( focused_step['start_time'] >= e['from'] && focused_step['end_time'] <= e['to'] ) )
                    
                    if(price_snapshot != null){
                        // const number_count = Object.keys(valid_user_keys).length
                        const number_count = valid_user_keys.length
                        data.push({'count':number_count, 'price_data':price_snapshot})
                    }
                }
            }catch(e){
            }

            for(var w=0; w<data.length; w++){
                const focused_data_point = data[w]
                const focused_time_unit = focused_data_point['price_data']['time_unit']
                const focused_payment_exchange_items = focused_data_point['price_data']['prices']
                const paying_accounts = focused_data_point['count']
                const time_share = steps / focused_time_unit
                if(total_payment_data == null){
                    focused_payment_exchange_items.forEach(price_object => {
                        total_payment_data[price_object['id']] = bigInt(0)
                    });
                }
                focused_payment_exchange_items.forEach(price_object => {
                    var total_amount_for_period = Math.floor((bigInt(paying_accounts).multiply(price_object['amount'])) * time_share)
                    total_payment_data[price_object['id']] = bigInt(total_payment_data[price_object['id']]).plus(bigInt(total_amount_for_period))
                });
            }

            if(this.income_stream_details[object['e5_id']] == null){
                this.income_stream_details[object['e5_id']] = {'data':data, 'total_payment_data':total_payment_data, 'time':Date.now()}
            }
        }

        // console.log('income_stream_data_points', 'total_payment_data', total_payment_data)
        // console.log('income_stream_data_points', 'max_count', max_count)
        
        // data = data.slice(Math.floor(data.length * this.props.app_state.graph_slice_proportion))

        var xVal = 1, yVal = 0;
        var dps = [];
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;
        var largest_number = this.get_total_supply_interval_figure(data)
        // console.log('income_stream_data_points','largest_number', largest_number)
        for(var v = 0; v < noOfDps; v++) {
            var pos = factor * xVal
            const focused_data_point = data[pos]
            yVal = 0
            if(focused_data_point != null && focused_data_point['count'] != 0 && largest_number != 0){
                // yVal = parseInt(bigInt(focused_data_point['count']).multiply(100).divide(largest_number))
                const price_data =  focused_data_point['price_data']['prices']
                var selected_price_item = price_data[0]
                yVal = bigInt(selected_price_item['amount']).multiply(focused_data_point['count'])
            }
            
            // yVal = data[factor * xVal]
            // yVal = data[i]
            if(yVal != null && focused_data_point != null){
                if(v == 25 || v == 76){
                    const price_data =  focused_data_point['price_data']['prices']
                    var selected_price_item = price_data[0]
                    for(var p = 0; p < price_data.length; p++) {
                        const price_item = price_data[p]
                        if(price_item['id'] == 3 || price_item['id'] == 5){
                            if(selected_price_item['id'] != 3 && selected_price_item['id'] != 5){
                                selected_price_item = price_item
                            }
                        }
                    }
                    const final_price_amount = bigInt(selected_price_item['amount']).multiply(focused_data_point['count'])
                    const token_name = this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[selected_price_item['id']]

                    dps.push({x: xVal,y: (yVal), indexLabel: ""+this.format_account_balance_figure(final_price_amount)+` ${token_name}`});//
                }else{
                    dps.push({x: xVal, y: (yVal)});//
                }
                xVal++;
            }
        }

        const scale = bigInt(largest_number).divide(1) == 0 ? 1 : bigInt(largest_number).divide(1)
        return {dps, total_payment_data, scale}
    }

    get_total_supply_interval_figure(valid_data){
        var largest = 0
        valid_data.forEach(valid_data_item => {
            if(valid_data_item['count'] > largest){
                largest = valid_data_item['count']
            }
        });
        return largest
    }

    get_price_data_snapshots(modification_events, object){
        const original_price_data = object['ipfs'].price_data
        const original_time_unit = object['ipfs'].time_unit == 0 ? 60*53 : object['ipfs'].time_unit
        const original_time = parseInt(object['event'].returnValues.p4/* timestamp */)
        const now = Math.floor(Date.now()/1000)
        const snapshots = [{'from':original_time, 'prices':original_price_data, 'time_unit':original_time_unit, 'to':now}]

        modification_events.forEach(event => {
            const config_item_array = event.returnValues.p3/* config_item_array */
            const config_item_pos = event.returnValues.p4/* config_item_pos */
            const new_config_item = event.returnValues.p5/* new_config_item */
            const timestamp = parseInt(event.returnValues.p6/* timestamp */)

            const last_configuration = structuredClone(snapshots[snapshots.length -1])
            if(config_item_array == 3/* amounts_for_buying */){
                last_configuration['prices'][config_item_pos]['amount'] = new_config_item
                last_configuration['from'] = timestamp
                snapshots[snapshots.length -1]['to'] = timestamp - 1
                snapshots.push(last_configuration)
            }
            else if(config_item_array == 1 && config_item_pos == 5/* <5>time_unit */){
                last_configuration['time_unit'] = new_config_item == 0 ? 60*53 : new_config_item
                last_configuration['from'] = timestamp
                snapshots[snapshots.length -1]['to'] = timestamp - 1
                snapshots.push(last_configuration)
            }
        });

        return snapshots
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
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2666']/* 'In Subscription ' */ + object['id'], 'details': this.props.app_state.loc['2667']/* 'Subscription Transfer Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_contract_transfer_item_logs(object)}
                </div>
            </div>
        )
    }

    filter_for_my_logs2(logs, object){
        var me = this.props.app_state.user_account_id[object['e5']] == null ? 1 : this.props.app_state.user_account_id[object['e5']]
        if(me == object['author']){
            return logs
        }else{
            var filtered_logs = []
            console.log('filter_my_logs', logs)
            logs.forEach(log_item => {
                var account = log_item['event'].returnValues.p2
                var account2 = log_item['event'].returnValues.p3
                if(me == account || me == account2){
                    filtered_logs.push(log_item)
                }
            });
            return filtered_logs
        }
    }

    render_contract_transfer_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.filter_for_my_logs2(this.get_item_logs(object, 'transfer'), object))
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

    get_item_logs(object, event) {
        if (this.props.app_state.subscription_events[object['id']] == null) {
            return []
        }
        return this.props.app_state.subscription_events[object['id']][event]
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
                        {this.render_detail_item('3', { 'title': from_to, 'details': this.props.app_state.loc['2413']/* 'Action: ' */+item['action'], 'size': 'l' })}
                    </div>
                    <div style={{ height: 5 }} />

                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+exchange_id], 'number':number, 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[exchange_id]})}>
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
                    {this.render_detail_item('3', { 'title': from_to, 'details':this.format_account_balance_figure(number)+' '+this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[exchange_id], 'size': 'l', 'footer': (new Date(item['event'].returnValues.p5*1000).toLocaleString()+' • '+this.get_time_difference(item['event'].returnValues.p5)) })}
                </div>
            )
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













    render_subscription_payment_logs(object){
        var he = this.props.height - 45
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2666']/* 'In Subscription ' */ + object['id'], 'details': this.props.app_state.loc['2668']/* 'Pay Subscription Events' */, 'size': 'l' })}
                    </div>
                    <div style={{margin:'5px 10px 0px 10px'}}>
                        <TextInput font={this.props.app_state.font} height={20} placeholder={this.props.app_state.loc['2669']/* Search account ID...' */} when_text_input_field_changed={this.when_subscription_payment_search_text_input_field_changed.bind(this)} text={this.state.subscription_payment_search_text} theme={this.props.theme}/>
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_pay_subscription_item_logs(object)}
                </div>
            </div>
        )
    }

    when_subscription_payment_search_text_input_field_changed(text){
        this.setState({subscription_payment_search_text: text})
    }

    //inefficient
    filter_subscription_payment_event_logs(logs, typed_id, object){
        var results = []
        if(typed_id == '') return logs;
        logs.forEach(log => {
            if(log.returnValues.p2.includes(typed_id.trim()) || this.get_sender_title_text(log.returnValues.p2, object).includes(typed_id.trim())){
                results.push(log)
            }
        });
        return results
    }

    render_pay_subscription_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.filter_for_my_logs(this.filter_subscription_payment_event_logs(this.get_item_logs(object, 'pay'), this.state.subscription_payment_search_text, object), 'p2', object))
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
                <div>
                    {/* <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index}>
                                    {this.render_pay_subscription_event_item(item, object, index)}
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
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_pay_subscription_item_clicked(index, item, object)}>
                                    {this.render_pay_subscription_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_pay_subscription_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_pay_subscription_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')
        // if (this.state.selected_pay_subscription_event_item == index) {
        //     this.setState({ selected_pay_subscription_event_item: null })
        // } else {
        //     this.setState({ selected_pay_subscription_event_item: index })
        // }
    }

    render_pay_subscription_event_item(item, object, index, full=false){
        var number = item.returnValues.p3
        if (this.state.selected_pay_subscription_event_item == index || full == true) {
            return (
                <div>
                    <div>
                        {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p2, object), 'details': 'Paying Account', 'size': 'l' })}
                    </div>
                    <div style={{ height: 5 }} />
                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['1757']/* 'Time Units: ' */, 'number':number, 'relativepower':this.props.app_state.loc['1628']/* 'units' */})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title':this.props.app_state.loc['1757']/* 'Time Units: ' */, 'subtitle': this.format_power_figure(number), 'barwidth': this.calculate_bar_width(number), 'number': this.format_account_balance_figure(number), 'barcolor': '', 'relativepower': this.props.app_state.loc['1628']/* 'units' */, })}
                    </div>

                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p5*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p5), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p4), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p2, object), 'details': this.props.app_state.loc['2670']/* 'Paying Account' */, 'size': 'l', 'footer': (new Date(item.returnValues.p5*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p5)) })}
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











    render_subscription_cancellations(object){
        var he = this.props.height - 45
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2666']/* 'In Subscription ' */ + object['id'], 'details': this.props.app_state.loc['2671']/* 'Cancel Subscription Events' */, 'size': 'l' })}
                    </div>
                    <div style={{margin:'5px 10px 0px 10px'}}>
                        <TextInput font={this.props.app_state.font} height={20} placeholder={this.props.app_state.loc['2669']/* 'Search account ID...' */} when_text_input_field_changed={this.when_subscription_cancellation_search_text_input_field_changed.bind(this)} text={this.state.subscription_cancellation_search_text} theme={this.props.theme}/>
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_cancel_subscription_item_logs(object)}
                </div>
            </div>
        )
    }

    when_subscription_cancellation_search_text_input_field_changed(text){
        this.setState({subscription_cancellation_search_text: text})
    }

    //inefficient
    filter_subscription_cancellation_event_logs(logs, typed_id, object){
        var results = []
        if(typed_id == '') return logs;
        logs.forEach(log => {
            if(log.returnValues.p2.includes(typed_id.trim()) || this.get_sender_title_text(log.returnValues.p2, object).includes(typed_id.trim())){
                results.push(log)
            }
        });
        return results
    }

    render_cancel_subscription_item_logs(object){
        var middle = this.props.height - 180;
        var items = [].concat(this.filter_for_my_logs(this.filter_subscription_cancellation_event_logs(this.get_item_logs(object, 'cancel'), this.state.subscription_cancellation_search_text, object), 'p2', object))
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
                                <div key={index} onClick={() => this.when_cancel_subscription_item_clicked(index)}>
                                    {this.render_cancel_subscription_event_item(item, object, index)}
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
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_cancel_subscription_item_clicked(index, item, object)}>
                                    {this.render_cancel_subscription_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_cancel_subscription_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_cancel_subscription_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')
        // if (this.state.selected_cancel_subscription_event_item == index) {
        //     this.setState({ selected_cancel_subscription_event_item: null })
        // } else {
        //     this.setState({ selected_cancel_subscription_event_item: index })
        // } 
    }

    render_cancel_subscription_event_item(item, object, index, full=false){
        var number = item.returnValues.p3
        if (this.state.selected_cancel_subscription_event_item == index || full == true) {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p2, object), 'details': this.props.app_state.loc['2672']/* 'Cancelling Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['1758']/* 'Subscription ID:  ' */+item.returnValues.p1, 'number':number, 'relativepower':this.props.app_state.loc['1628']/* 'units' */})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title':this.props.app_state.loc['1758']/* 'Subscription ID:  ' */+item.returnValues.p1, 'subtitle': this.format_power_figure(number), 'barwidth': this.calculate_bar_width(number), 'number': this.format_account_balance_figure(number), 'barcolor': '', 'relativepower': this.props.app_state.loc['1628']/* 'units' */, })}
                    </div>

                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p5*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p5), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p4), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p2, object), 'details': this.props.app_state.loc['2672']/* 'Cancelling Account' */, 'size': 'l', 'footer': (new Date(item.returnValues.p5*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p5)) })}
                </div>
            )
        }
    }












    render_subscription_collections(object){
        var he = this.props.height - 45
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2666']/* 'In Subscription ' */ + object['id'], 'details': this.props.app_state.loc['2673']/* 'Collect Subscription Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_collect_subscription_item_logs(object)}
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

    render_collect_subscription_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.filter_for_my_logs(this.get_item_logs(object, 'collect'), 'p2', object))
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
                                            <img alt="" src={this.props.app_state.theme['letter']} style={{ height: 30, width: 'auto' }} />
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
                                    {this.render_collect_subscription_event_item(item, object, index)}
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
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_collect_subscription_item_clicked(index, item, object)}>
                                    {this.render_collect_subscription_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_collect_subscription_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_collect_subscription_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')
        // if (this.state.selected_collect_subscription_event_item == index) {
        //     this.setState({ selected_collect_subscription_event_item: null })
        // } else {
        //     this.setState({ selected_collect_subscription_event_item: index })
        // } 
    }

    render_collect_subscription_event_item(item, object, index, full=false){
        var number = item.returnValues.p3
        if (this.state.selected_collect_subscription_event_item == index || full == true) {
            return (
                <div>
                    <div>
                        {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p2, object), 'details': this.props.app_state.loc['2674']/* 'Collecting Account' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: 5 }} />
                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['2675']/* 'Total Time Units Collected' */, 'number':number, 'relativepower':this.props.app_state.loc['2676']/* 'units' */})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title':this.props.app_state.loc['2675']/* 'Total Time Units Collected' */, 'subtitle': this.format_power_figure(number), 'barwidth': this.calculate_bar_width(number), 'number': this.format_account_balance_figure(number), 'barcolor': '', 'relativepower': this.props.app_state.loc['2676']/* 'units' */, })}
                    </div>

                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p5*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p5), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p4), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p2, object), 'details': this.format_account_balance_figure(number)+' '+this.props.app_state.loc['2676']/* 'units' */, 'size': 'l', 'footer': (new Date(item.returnValues.p5*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p5)) })}
                </div>
            )
        }
    }















    render_modification_events(object){
        var he = this.props.height - 45
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2666']/* 'In Subscription ' */ + object['id'], 'details': this.props.app_state.loc['2677']/* 'Modify Subscription Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_modify_subscription_item_logs(object)}
                </div>
            </div>
        )
    }

    render_modify_subscription_item_logs(object){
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
                                <div key={index} onClick={() => this.when_modify_subscription_item_clicked(index)}>
                                    {this.render_modify_subscription_event_item(item, object, index)}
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
                                <div style={{ 'padding': '2px 5px 2px 5px' }}  onClick={() => this.when_modify_subscription_item_clicked(index, item, object)}>
                                    {this.render_modify_subscription_event_item(item, object, index)}
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    when_modify_subscription_item_clicked(index, item, object){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_modify_subscription_event_item(item, object, index, true), 'item':item}, 'render_event_item_details')
        // if (this.state.selected_modify_subscription_event_item == index) {
        //     this.setState({ selected_modify_subscription_event_item: null })
        // } else {
        //     this.setState({ selected_modify_subscription_event_item: index })
        // } 
    }

    render_modify_subscription_event_item(item, object, index, full=false){
        if (this.state.selected_modify_subscription_event_item == index || full == true) {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p2, object), 'details': this.props.app_state.loc['2179']/* 'Modifier' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': this.get_target_identifier(item), 'details': this.props.app_state.loc['2183']/* 'Targeted Modify Item' */, 'size': 'l' })}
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
                    {this.render_detail_item('3', { 'title': this.get_target_identifier(item), 'details': this.props.app_state.loc['2183']/* 'Targeted Modify Item' */, 'size': 'l', 'footer': (new Date(item.returnValues.p6*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p6)) })}
                </div>
            )
        }
    }

    //ctrl-c, ctrl-v
    get_target_identifier(item) {
        var obj = this.get_contract_modify_details()

        var target_array_pos = item.returnValues.p3
        var target_array_item = item.returnValues.p4

        if(target_array_pos == 3/* contract_entry_amounts */){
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
        var subscription = object['data']
        var exchange_id = subscription[2][target_array_item]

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
                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':title, 'number':number, 'relativepower':this.props.app_state.loc['1904']/* 'units' */})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title': title, 'subtitle': this.format_power_figure(number), 'barwidth': this.calculate_bar_width(number), 'number': this.format_account_balance_figure(number), 'barcolor': '', 'relativepower': this.props.app_state.loc['1904']/* 'units' */, })}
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
            'Target Authority':{'position':[1,0], 'picker':'id', 'powerlimit':63},
            'Target Beneficiary':{'position':[1,6], 'picker':'id', 'powerlimit':63},
            'Minimum Buy Amount':{'position':[1,1], 'picker':'number', 'powerlimit':63},
            'Maximum Buy Amount':{'position':[1,3], 'picker':'number', 'powerlimit':63}, 
            'Minimum Cancellable Balance Amount':{'position':[1,4], 'picker':'number', 'powerlimit':63},
        }

        obj[this.props.app_state.loc['438a']]/* 'Target Authority' */ = {'position':[1,0], 'picker':'id', 'powerlimit':63}
        obj[this.props.app_state.loc['438b']]/* 'Target Beneficiary' */ = {'position':[1,6], 'picker':'id', 'powerlimit':63}
        obj[this.props.app_state.loc['438c']]/* 'Minimum Buy Amount' */ = {'position':[1,1], 'picker':'number', 'powerlimit':63}
        obj[this.props.app_state.loc['438d']]/* 'Maximum Buy Amount' */ = {'position':[1,3], 'picker':'number', 'powerlimit':63}
        obj[this.props.app_state.loc['438e']]/* 'Minimum Cancellable Balance Amount' */ = {'position':[1,4], 'picker':'number', 'powerlimit':63}


        return obj
    }












    render_modify_moderator_logs(object){
        var he = this.props.height - 45
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2666']/* 'In Subscription ' */ + object['id'], 'details': this.props.app_state.loc['2678']/* 'Subscription Modify Moderator Events' */, 'size': 'l' })}
                    </div>
                    <div style={{ height: '1px', 'background-color': this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px' }} />
                    {this.render_modify_moderator_item_logs(object)}
                </div>
            </div>
        )
    }

    get_moderator_item_logs(object, event){
        if (this.props.app_state.moderator_events[object['id']] == null) {
            return []
        }
        return this.props.app_state.moderator_events[object['id']][event]
    }

    render_modify_moderator_item_logs(object){
        var middle = this.props.height - 149;
        var items = [].concat(this.get_moderator_item_logs(object, 'modify_moderator'))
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
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': authority_val, 'size': 'l', 'footer': (new Date(item.returnValues.p7*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p7)) })}
                </div>
            )
        }
    }














    render_interactable_checker_logs(object){
        var he = this.props.height - 45
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2666']/* 'In Subscription ' */ + object['id'], 'details': this.props.app_state.loc['2679']/* 'Subscription Access Rights Settings Events' */, 'size': 'l' })}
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
        var interactable_checker_obj = {'0':this.props.app_state.loc['2110']/* 'Access Rights Disabled(Public)' */,'1':this.props.app_state.loc['2111']/* 'Access Rights Enabled(Private)' */}
        var interactable_checker = interactable_checker_obj[item.returnValues.p6]
        if (this.state.selected_interactable_checker_event_item == index || full == true) {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': interactable_checker, 'details': this.props.app_state.loc['2112']/* 'Access Rights Status' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p4, object), 'details': this.props.app_state.loc['2113']/* 'Moderator Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p7*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p7), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p8), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': interactable_checker, 'details': this.props.app_state.loc['2112']/* 'Acces Rights Status' */, 'size': 'l' , 'footer': (new Date(item.returnValues.p7*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p7))})}
                </div>
            )
        }
    }











    render_interactable_accounts_logs(object){
        var he = this.props.height - 45
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2666']/* 'In Subscription ' */ + object['id'], 'details': this.props.app_state.loc['2680']/* 'Subscription Account Access Settings Events' */, 'size': 'l' })}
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
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': this.props.app_state.loc['2106']/* 'Targeted Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p4, object), 'details': this.props.app_state.loc['2107']/* 'Moderator Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />

                    {this.render_detail_item('3', { 'title': this.get_future_time_difference(item.returnValues.p6), 'details': this.props.app_state.loc['2117']/* 'Until: ' */+(new Date(item.returnValues.p6*1000)), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p7*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p7), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p8), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': this.props.app_state.loc['2106']/* Targeted Account' */, 'size': 'l', 'footer': (new Date(item.returnValues.p7*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p7)) })}
                </div>
            )
        }
    }











    render_blocked_accounts_logs(object){
        var he = this.props.height - 45
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2666']/* 'In Subscription '  */+ object['id'], 'details': this.props.app_state.loc['2681']/* 'Subscription Blocked Account Events' */, 'size': 'l' })}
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
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': this.props.app_state.loc['2115']/* 'Targeted Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p4, object), 'details': this.props.app_state.loc['2113']/* 'Moderator Account' */, 'size': 'l' })}
                    <div style={{ height: 5 }} />

                    {this.render_detail_item('3', { 'title': this.get_future_time_difference(item.returnValues.p6), 'details': this.props.app_state.loc['2117']/* 'Until: ' */+(new Date(item.returnValues.p6*1000)), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p7*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p7), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p8), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': this.get_sender_title_text(item.returnValues.p3, object), 'details': this.props.app_state.loc['2115']/* 'Targeted Account' */, 'size': 'l', 'footer': (new Date(item.returnValues.p7*1000).toLocaleString()+' • '+this.get_time_difference(item.returnValues.p7)) })}
                </div>
            )
        }
    }













    render_search_ui(object){
       var he = this.props.height - 45
        // var object = this.get_subscription_items()[this.props.selected_subscription_item]
        return (
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px', 'margin': '0px 0px 0px 0px', 'padding': '0px 0px 0px 0px',  }}>
                <div style={{ 'overflow-y': 'auto', height: he, padding: '5px 0px 5px 0px' }}>
                    <div style={{ padding: '5px 5px 5px 5px' }}>
                        {this.render_detail_item('3', { 'title': this.props.app_state.loc['2666']/* 'In Subscription ' */ + object['id'], 'details': this.props.app_state.loc['2682']/* 'Search Subscription Payment' */, 'size': 'l' })}
                    </div>
                    <div className="row" style={{ padding: '5px 10px 5px 10px', width:'103%' }}>
                        <div className="row" style={{width:'100%'}}>
                            <div className="col-11" style={{'margin': '0px 0px 0px 0px'}}>
                                <TextInput font={this.props.app_state.font} height={25} placeholder={this.props.app_state.loc['2682']/* 'Enter ID or Alias...' */} when_text_input_field_changed={this.when_text_input_field_changed.bind(this)} text={this.state.typed_search_id} theme={this.props.theme}/>
                            </div>
                            <div className="col-1" style={{'padding': '0px 10px 0px 0px'}}>
                                <div onClick={()=>this.perform_search(object)}>
                                    <div className="text-end" style={{'padding': '5px 0px 0px 0px'}} >
                                        <div className="text-end">
                                            {this.render_detail_item('17', {'src':this.props.theme['add_text'], 'style': { height:37, width:'auto' }})}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {this.render_search_results_if_any(object)}
                </div>
            </div>
        ) 
    }

    when_text_input_field_changed(text){
        this.setState({typed_search_id: text})
    }


    async perform_search(object){
        var typed_account = await this.get_typed_alias_id(this.state.typed_search_id.trim())

        if(typed_account == ''){
            this.props.notify(this.props.app_state.loc['128']/* 'Type something.' */, 3800)
        }
        else if(isNaN(typed_account)){
            this.props.notify(this.props.app_state.loc['1576']/* 'That ID is not valid.' */, 3800)
        }
        else if(parseInt(typed_account) < 1001){
            this.props.notify(this.props.app_state.loc['1576']/* 'That ID is not valid.' */, 3800)
        }else{
            // this.props.notify(this.props.app_state.loc['2509']/* 'Searching...' */, 800)
            this.setState({searched_account: typed_account})
            this.props.get_accounts_payment_information(object['id'], object['e5'], typed_account)
        }
        
    }

    async get_typed_alias_id(alias){
        if(!isNaN(alias)){
            return alias
        }
        await this.props.get_account_id_from_alias(alias)
        var id = (this.props.app_state.alias_owners[this.props.app_state.selected_e5][alias] == null ? alias : this.props.app_state.alias_owners[this.props.app_state.selected_e5][alias])

        return id
    }


    render_search_results_if_any(object){
        const result = this.props.app_state.subscription_search_result[object['id']+this.state.searched_account]
        if(result == null || result['events'].length == 0){
            var items = [0, 1]
            return (
                <div>
                    <div style={{ overflow: 'auto'}}>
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
        }else{
            const result_events = [].concat(result['events'])
            var first_payment_time = result_events[0].returnValues.p5
            var latest_payment_time = result_events[result_events.length-1].returnValues.p5
            var time_unit = object['data'][1][5] == 0 ? 60*53 : object['data'][1][5]
            var remaining_time_units = Math.floor(result['payment'] / time_unit)
            return(
                <div style={{ margin: '5px 10px 5px 10px' }}>
                    {this.render_detail_item('3', {'title':this.get_time_diff(result['payment']), 'details':this.props.app_state.loc['2683']/* 'Remaining Subscription Time' */, 'size':'l'})}
                    <div style={{height: 10}}/>
                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['2684']/* 'Remaining Time Units (As of Now)' */, 'number':remaining_time_units, 'relativepower':this.props.app_state.loc['2685']/* time-units' */})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title':this.props.app_state.loc['2684']/* 'Remaining Time Units (As of Now)' */, 'subtitle': this.format_power_figure(remaining_time_units), 'barwidth': this.calculate_bar_width(remaining_time_units), 'number': this.format_account_balance_figure(remaining_time_units), 'barcolor': '', 'relativepower': this.props.app_state.loc['2685']/* time-units' */, })}
                    </div>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':''+(new Date(latest_payment_time*1000))+', '+(this.get_time_difference(latest_payment_time))+this.props.app_state.loc['1698a']/* ago. */, 'details':this.props.app_state.loc['2686']/* 'Latest Payment Time' */, 'size':'l'})}
                    <div style={{height: 10}}/>
    
                    {this.render_detail_item('3', {'title':''+(new Date(first_payment_time*1000))+', '+(this.get_time_difference(first_payment_time))+this.props.app_state.loc['1698a']/* ago. */, 'details':this.props.app_state.loc['2688']/* 'First Payment Time' */, 'size':'l'})}
                    
                    {this.render_chart_data_if_size_works(result)}
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2804']/* Payment History */,'details':this.props.app_state.loc['2805']/* Their payment history is shown below. */, 'size':'l'})}
                    <div style={{height: 10}}/>
                    {this.render_searched_accounts_payment_history(result_events)}

                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
    }

    render_searched_accounts_payment_history(events){
        var items = events.reverse()
        if (items.length == 0) {
            items = [0, 1]
            return (
                <div>
                    <div style={{}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px' }}>
                            {items.map((item, index) => (
                                <li style={{ 'padding': '2px 5px 2px 5px' }} onClick={() => console.log()}>
                                    <div style={{ height: 60, width: '100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px', 'padding': '10px 0px 10px 10px', 'display': 'flex', 'align-items': 'center', 'justify-content': 'center' }}>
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
                <div>
                    <ul style={{ 'padding': '0px 0px 0px 0px' ,'list-style':'none'}}>
                        {items.map((item, index) => (
                            <li style={{ 'padding': '2px 5px 2px 5px' }}>
                                <div key={index} onClick={() => this.when_searched_account_paid_item_clicked(index, item)}>
                                    {this.render_searched_account_event_item(item, index)}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )
        }
    }

    when_searched_account_paid_item_clicked(index, item){
        if(this.props.app_state.dialog_bottomsheet == true) return;
        this.props.show_dialog_bottomsheet({'view':this.render_searched_account_event_item(item, index, true), 'item':item}, 'render_event_item_details')
        // if (this.state.selected_pay_subscription_event_item2 == index) {
        //     this.setState({ selected_pay_subscription_event_item2: null })
        // } else {
        //     this.setState({ selected_pay_subscription_event_item2: index })
        // }
    }

    render_searched_account_event_item(item, index, full=false){
        var number = item.returnValues.p3
        var payment_time = item.returnValues.p5
        if (this.state.selected_pay_subscription_event_item2 == index || full == true) {
            return (
                <div>
                    <div>
                        {this.render_detail_item('3', { 'title': ''+(this.get_time_difference(payment_time))+this.props.app_state.loc['1698a']/* ago. */, 'details': ''+(new Date(payment_time*1000)), 'size': 'l' })}
                    </div>
                    <div style={{ height: 5 }} />
                    <div style={{ 'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px ' + this.props.theme['card_shadow_color'], 'margin': '0px 0px 0px 0px', 'padding': '10px 5px 5px 5px', 'border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['1757']/* 'Time Units: ' */, 'number':number, 'relativepower':this.props.app_state.loc['1628']/* 'units' */})}>
                        {this.render_detail_item('2', { 'style': 'l', 'title':this.props.app_state.loc['1757']/* 'Time Units: ' */, 'subtitle': this.format_power_figure(number), 'barwidth': this.calculate_bar_width(number), 'number': this.format_account_balance_figure(number), 'barcolor': '', 'relativepower': this.props.app_state.loc['1628']/* 'units' */, })}
                    </div>

                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', {'title': (new Date(item.returnValues.p5*1000).toLocaleString()),  'details': this.get_time_difference(item.returnValues.p5), 'size': 'l' })}
                    <div style={{ height: 5 }} />
                    {this.render_detail_item('3', { 'title': number_with_commas(item.returnValues.p4), 'details': this.props.app_state.loc['1744']/* 'Block Number' */, 'size': 'l' })}
                </div>
            )
        } else {
            return (
                <div>
                    {this.render_detail_item('3', { 'title': ''+this.format_account_balance_figure(number)+ ' '+ this.props.app_state.loc['2685']/* time-units' */, 'details': ''+(new Date(payment_time*1000))+' • '+(this.get_time_difference(payment_time))+this.props.app_state.loc['1698a']/* ago. */, 'size': 'l' })}
                </div>
            )
        }
    }   

    render_chart_data_if_size_works(result){
        if(result['events'].length > 23){
            const datapoints = this.get_search_result_data_points(result['events'])
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2692']/* 'Time Units Paid For' */, 'details':this.props.app_state.loc['2693']/* 'Chart containing the amount in time units that have been accumulated.' */, 'size':'l'})}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('6', {'dataPoints':datapoints.dps, 'start_time':datapoints.starting_time, 'interval':110, 'hide_label':true})}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2694']/* 'Y-Axis: Time Units' */, 'details':this.props.app_state.loc['2695']/* 'X-Axis: Time' */, 'size':'l'})}
                    <div style={{height: 10}}/>
                </div>
            )
        }
    }

    get_search_result_data_points(events){
        var data = []
        try{
            for(var i=0; i<events.length; i++){
                if(i==0){
                    // data.push(parseInt(events[i].returnValues.p3))
                    data.push(bigInt(events[i].returnValues.p3))
                }else{
                    // data.push(data[data.length-1]+bigInt(events[i].returnValues.p3))
                    data.push(bigInt(data[data.length-1]).add(bigInt(events[i].returnValues.p3)))
                }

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
        }catch(e){

        }

        var xVal = 1, yVal = 0;
        var dps = [];
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;
        // var noOfDps = data.length
        var largest_number = this.get_interval_figure(events)
        for(var i = 0; i < noOfDps; i++) {
            yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest_number))
            // yVal = data[factor * xVal]
            // yVal = data[i]
            if(yVal != null && data[factor * xVal] != null){
                if(i%(Math.round(noOfDps/10)) == 0 && i != 0){
                    dps.push({x: xVal,y: yVal, indexLabel: ""+this.format_account_balance_figure(data[factor * xVal])});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            }
            
        }


        const chart_starting_time = events.length == 0 ? null : events[0].returnValues.p5*1000

        return { dps, starting_time: chart_starting_time }
    }

    get_interval_figure(events){
        var data = []
        events.forEach(event => {
            data.push(bigInt(event.returnValues.p3))
        });
        var largest = Math.max.apply(Math, data);
        return largest
    }

    get_lowest_figure(events){
        var data = []
        events.forEach(event => {
            data.push(bigInt(event.returnValues.p3))
        });
        var largest = Math.min.apply(Math, data);
        return largest
    }











    render_object_fulfilled_obligations_section(object){
        var he = this.props.height-45
        

        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                    {this.render_object_fulfilment_history(object)}                    
                </div>
            </div>
        )
    }

    render_object_fulfilment_history(object){
        const fulfilment_data = this.get_fulfillment_data(object)
        if(fulfilment_data.length == 0){
            return(
                <div>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['1593lx']/* 'Fulfilment history.' */, 'details':this.props.app_state.loc['1593lz']/* 'When you fulfil your obligations, the transactions will show here.' */, 'size':'l'})}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                    {this.render_empty_views(3)}
                </div>
            )
        }
        return(
            <div>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['1593lx']/* 'Fulfilment history.' */, 'details':this.props.app_state.loc['1593ly']/* 'Your fulfilment history in multiple public contracts.' */, 'size':'l'})}
                <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                {fulfilment_data.map((item, index) => (
                    <div style={{'padding': '3px'}} onClick={() => this.when_fufilled_item_clicked(item)}>
                        {this.render_fulfilment_data_item(item)}
                    </div>
                ))}
            </div>
        )
    }

    get_fulfillment_data(object){
        const unsorted_fulfilment_data = this.props.app_state.accounts_fulfilled_obligation_data[object['id']] || [];
        const fulfilment_data = this.sortByAttributeDescending(unsorted_fulfilment_data, 'time')
        
        const my_account = this.props.app_state.user_account_id[object['e5']]
        if(object['id'] != 5 && (object['moderators'].includes(my_account) || object['event'].returnValues.p3 == my_account)){
            return fulfilment_data
        }
        else{
            return []
        }
    }

    render_fulfilment_data_item(item){
        const time = item['time']
        const title = item['contract'] + ' • ' + this.get_time_diff((Date.now()/1000) - (parseInt(time)))+this.props.app_state.loc['1698a']/* ' ago' */
        const details = ''+(new Date(time*1000).toLocaleString())
        return(
            <div>
                {this.render_detail_item('3', {'title':title, 'details':details, 'size':'l'})}
            </div>
        )
    }

    when_fufilled_item_clicked(item){
        this.props.show_dialog_bottomsheet({'item':item}, 'show_my_obligation_fulfilment_item')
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
        if(item_id == '3' || item_id == '7' || item_id == '8'|| item_id == '9' || item_id == '11' || item_id == '12' || item_id == '2')uploaded_data = this.props.app_state.uploaded_data
        return(
            <div>
                <ViewGroups token_name_thumbnail_directory={this.props.app_state?.token_name_thumbnail_directory} e5s={this.props.app_state?.e5s} uploaded_data={uploaded_data} show_view_iframe_link_bottomsheet={this.props.show_view_iframe_link_bottomsheet.bind(this)} graph_type={this.props.app_state.graph_type} font={this.props.app_state.font} item_id={item_id} object_data={object_data} theme={this.props.theme} width={width} select_deselect_tag={this.props.select_deselect_tag.bind(this)}/>
            </div>
        )

    }


    calculate_bar_width(num){
        if(num == null) return '0%'
        var last_two_digits = num.toString().slice(0, 1)+'0';
        if(num > 10){
            last_two_digits = num.toString().slice(0, 2);
        }
        return last_two_digits+'%'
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

    format_power_figure(amount) {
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




export default SubscriptionDetailsSection;