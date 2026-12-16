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
// import E5EmptyIcon from './../assets/e5empty_icon.png';
// import E5EmptyIcon3 from './../assets/e5empty_icon3.png';
import LocationViewer from './../components/location_viewer';

import { SwipeableList, SwipeableListItem } from '@sandstreamdev/react-swipeable-list';
import '@sandstreamdev/react-swipeable-list/dist/styles.css';
import Linkify from "linkify-react";
import { motion, AnimatePresence } from "framer-motion";
import words from 'profane-words'
import * as naughtyWords from 'naughty-words';

import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { ViewPager, Frame, Track, View } from 'react-view-pager'

import { Virtuoso } from "react-virtuoso";
import { VList } from "virtua";

var bigInt = require("big-integer");

function bgN(number, power) {
  return bigInt((number+"e"+power)).toString();
}

function number_with_commas(x) {
    if(x == null) x = '';
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function start_and_end(str) {
  if (str.length > 35) {
    return str.substr(0, 20) + '...' + str.substr(str.length-10, str.length);
  }
  return str;
}

function start_and_end2(str) {
  if (str.length > 13) {
    return str.substr(0, 6) + '...' + str.substr(str.length-6, str.length);
  }
  return str;
}

function TreeNode(data) {
  this.data     = data;
  this.parent   = null;
  this.children = [];
}

TreeNode.comparer = function (a, b) { 
  return a.data.sort < b.data.sort ? 0 : 1; 
};

TreeNode.prototype.sortRecursive = function () {
  this.children.sort(TreeNode.comparer);
  for (var i=0, l=this.children.length; i<l; i++) {
    this.children[i].sortRecursive();
  }
  return this;
};

function toTree(data) {
  var nodeById = {}, i = 0, l = data.length, node;

  nodeById[0] = new TreeNode(); // that's the root node

  for (i=0; i<l; i++) {  // make TreeNode objects for each item
    nodeById[ data[i].index ] = new TreeNode(data[i]);
  }
  for (i=0; i<l; i++) {  // link all TreeNode objects
    node = nodeById[ data[i].index ];
    node.parent = nodeById[node.data.parent];
    node.parent.children.push(node);
  }
  return nodeById[0].sortRecursive();
}

function capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

class StorefrontDetailsSection extends Component {
    
    state = {
        selected: 0, navigate_view_storefront_list_detail_tags_object: this.get_navigate_storefront_list_detail_tags_object_tags(), entered_text:'', focused_message:{'tree':{}}, comment_structure_tags: this.get_comment_structure_tags(), hidden_message_children_array:[], visible_hidden_messages:[], selected_rating_group_filter:{}, bag_id_search_text:'', selected_price_tag:{}, selected_token_tag:{}, startIndex: 100000, refund_search_text:'', order_search_text:'', purchase_search_text:''
    };

    reset_tags(){
        var object = this.get_item_in_array(this.get_storefront_items(),this.props.selected_storefront_item);
        if(object != null && object['ipfs'].get_option_storefront_type_object != null){
            var selected_item = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')
            
            if(selected_item == 1){
                this.setState({navigate_view_storefront_list_detail_tags_object: this.get_navigate_storefront_list_detail_tags_object_tags()})
            }else{
                this.setState({navigate_view_storefront_list_detail_tags_object: this.get_navigate_storefront_auction_list_detail_tags_object_tags(), selected_variant: null})
            }
        }else{
            this.setState({navigate_view_storefront_list_detail_tags_object: this.get_navigate_storefront_list_detail_tags_object_tags()})
        }
    }

    get_comment_structure_tags(){
        return{
            'i':{
                active:'e',
            },
            'e':[
                ['xor','',0], ['e',this.props.app_state.loc['1671']/* 'channel-structure' */, this.props.app_state.loc['1672']/* 'comment-structure' */, this.props.app_state.loc['a2527ca']/* 'ratings ⭐' */], [1]
            ],
        };
    }

    get_navigate_storefront_list_detail_tags_object_tags(){
        var obj = {
          'i':{
              active:'e', 
          },
          'e':[
              ['xor','',0], ['e',this.props.app_state.loc['2028']/* 'metadata' */, this.props.app_state.loc['2642cn']/* 'variants 🎒' */, this.props.app_state.loc['2030']/* 'activity' */,this.props.app_state.loc['2695d']/* 'catalogue' *//* , this.props.app_state.loc['2695j'] *//* 'similar 𐙚' */, 'e.'+this.props.app_state.loc['2603']/* 'e.direct-purchases' */, this.props.app_state.loc['2642cw']/* 'purchase-requests 📝' */, 'e.'+this.props.app_state.loc['2642br']/* 'e.indexer-orders' */, 'e.'+this.props.app_state.loc['2642dd']/* 'refunds' */, this.props.app_state.loc['2642cy']/* 'bag-receipts' */, this.props.app_state.loc['2642cl']/* 'accessibles 📂' */, this.props.app_state.loc['2642dc']/* 'operation-certificates 📜' */],[1]
          ],
          'direct-purchases':[
              ['xor','e',1], [this.props.app_state.loc['2603']/* 'direct-purchases' */,this.props.app_state.loc['2695g']/* 'all' */,this.props.app_state.loc['2604']/* 'unfulfilled' */,this.props.app_state.loc['2605']/* 'fulfilled' */], [1],[1]
          ],
        }

        obj[this.props.app_state.loc['2603']] = [
            ['xor','e',1], [this.props.app_state.loc['2603']/* 'direct-purchases' */,this.props.app_state.loc['2695g']/* 'all' */,this.props.app_state.loc['2604']/* 'unfulfilled' */,this.props.app_state.loc['2605']/* 'fulfilled' */], [1],[1]
        ]

        obj[this.props.app_state.loc['2642br']/* 'indexer-orders' */] = [
            ['xor','e',1], [this.props.app_state.loc['2642br']/* 'indexer-orders' */,this.props.app_state.loc['2695g']/* 'all' */,this.props.app_state.loc['2604']/* 'unfulfilled' */,this.props.app_state.loc['2605']/* 'fulfilled' */], [1],[1]
        ]

        obj[this.props.app_state.loc['2642dd']/* 'refunds' */] = [
            ['xor','e',1], [this.props.app_state.loc['2642dd']/* 'refunds' */,this.props.app_state.loc['2695g']/* 'all' */, this.props.app_state.loc['2642di']/* 'pending ⏳' */, this.props.app_state.loc['2642dj']/* 'approved 🟢' */, this.props.app_state.loc['2642dl']/* 'finalized ✅' */], [1],[1]
        ]

        return obj
    }

    get_navigate_storefront_auction_list_detail_tags_object_tags(){
        var obj = {
          'i':{
              active:'e', 
          },
          'e':[
              ['xor','',0], ['e',this.props.app_state.loc['2028']/* 'metadata' */, this.props.app_state.loc['2642d']/* 'bids 🙋‍♂️' */, this.props.app_state.loc['2695d']/* 'catalogue' */,this.props.app_state.loc['2030']/* 'activity' */, this.props.app_state.loc['2642dc']/* 'operation-certificates 📜' */],[1]
          ],
        }

        return obj
    }




    componentDidMount() {
        this.interval = setInterval(() => this.check_for_new_responses_and_messages(), this.props.app_state.details_section_syncy_time);
        // setTimeout(() => this.virtuoso_list?.scrollToIndex(this.get_message_count() - 1, { align: "end", smooth: false, }), 50);
        setTimeout(() => this.virtuoso_list?.scrollToIndex({ index: "LAST", align: "end" }), 50);
        this.setState({screen_width: this.screen.offsetWidth})
    }

    componentWillUnmount() {
        clearInterval(this.interval);
    }

    check_for_new_responses_and_messages() {
        if(this.props.selected_storefront_item != null){
            var object = this.get_item_in_array(this.get_storefront_items(), this.props.selected_storefront_item);
            if(object == null) return;
            this.perform_fetch_work(object)
        }
    }

    perform_fetch_work(object){
        const active = this.state.navigate_view_storefront_list_detail_tags_object['i'].active
        const selected_item = this.get_selected_item(this.state.navigate_view_storefront_list_detail_tags_object, active)

        if(selected_item == this.props.app_state.loc['2030']/* 'activity' */){
            this.props.get_objects_messages(object['id'], object['e5'])
        }
        else if(selected_item == this.props.app_state.loc['2642d']/* 'bids 🙋‍♂️' */){
            this.props.get_storefront_auction_bids(object)
        }
        else if(active == this.props.app_state.loc['2603']/* 'direct-purchases' */){
            this.props.get_direct_purchase_events(object['id'], object['e5'])
        }
        else if(active == this.props.app_state.loc['2642br']/* 'indexer-orders' */){
            this.props.get_direct_purchase_orders(object['id'], object['e5'])
        }
        else if(selected_item == this.props.app_state.loc['2642cl']/* 'accessibles 📂' */){
            this.props.get_direct_purchase_files(object)
        }
        else if(selected_item == this.props.app_state.loc['2642cw']/* 'purchase-requests 📝' */){
            this.props.get_storefron_purchase_requests(object['id'], object['e5'])
        }
        else if(selected_item == this.props.app_state.loc['2642cy']/* 'bag-receipts 🧾' */){
            this.props.get_storefront_bag_payment_update_messages(object['id'], object['e5'], object)
        }
        else if(selected_item == this.props.app_state.loc['2642dc']/* 'operation-certificates 📜' */){
            this.props.get_objects_showcased_certificates(object)
        }
        else if(active == this.props.app_state.loc['2642dd']/* 'refunds' */){
            this.props.fetch_storefront_refund_requests(object)
        }
    }





    render(){
        return(
            <div ref={(el) => (this.screen = el)}>{this.render_storefront_list_detail()}</div>
        )
    }

    render_storefront_list_detail(){
        if(this.props.selected_storefront_item == null){
            return(
                <div>
                    {this.render_empty_detail_object()}
                </div>
            )
        }else{
            return(
                <div>
                    {this.render_storefront_details_section()}
                    <div style={{ width:'100%','padding':'0px 0px 0px 0px','margin':'0px 0px 0px 0px', 'max-width':'470px'}}>
                        <Tags ref={c => this.bottom_tags = c} font={this.props.app_state.font} page_tags_object={this.state.navigate_view_storefront_list_detail_tags_object} tag_size={'l'} when_tags_updated={this.when_navigate_view_storefront_list_detail_tags_object_updated.bind(this)} theme={this.props.theme} app_state={this.props.app_state}
                        />
                    </div>
                </div>
            )
        }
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

    when_navigate_view_storefront_list_detail_tags_object_updated(tag_obj){
        this.setState({navigate_view_storefront_list_detail_tags_object: tag_obj})
        var me = this;
        setTimeout(function() {
            me.check_for_new_responses_and_messages()
        }, (1 * 300));
        

    }

    get_item_in_array(object_array, id){
        var object = object_array.find(x => x['e5_id'] === id);
        return object
    }

    render_storefront_details_section(){
        var selected_item = this.get_selected_item(this.state.navigate_view_storefront_list_detail_tags_object, this.state.navigate_view_storefront_list_detail_tags_object['i'].active)
        var object = this.get_item_in_array(this.get_storefront_items(),this.props.selected_storefront_item);

        if(object == null || object['ipfs'] == null){
            return(
                <div>
                    {this.render_empty_detail_object()}
                </div>
            )
        }
        
        var storefront_type = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')
        // if(storefront_type == 1){
        //     if(this.props.screensize != 'l'){
        //         return this.render_post_list_group_if_touch_screen(object)
        //     }
        // }else{
        //     if(this.props.screensize != 'l'){
        //         return this.render_post_list_group_if_touch_screen2(object)
        //     }
        // }

        if(selected_item == this.props.app_state.loc['2028']/* 'metadata' */){
            return(
                <div>
                    {this.render_storefront_main_details_section(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2030']/* 'activity' */){
            return(
                <div>
                    {this.render_storefront_message_activity(object)}
                </div>
            ) 
        }
        else if(selected_item == this.props.app_state.loc['2695d']/* 'catalogue' */){
            return(
                <div>
                    {this.render_storefront_authors_catalogue(object)}
                </div>
            )
        }
        else if(this.state.navigate_view_storefront_list_detail_tags_object['i'].active == this.props.app_state.loc['2603']/* 'direct-purchases' */){
            return(
                <div>
                    {this.render_direct_purchases(object)}
                </div>
            )
        }
        else if(this.state.navigate_view_storefront_list_detail_tags_object['i'].active == this.props.app_state.loc['2642br']/* 'indexer-orders' */){
            return(
                <div>
                    {this.render_storefront_orders(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2642d']/* 'bids 🙋‍♂️' */){
            return(
                <div>
                    {this.render_storefront_auction_bids(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2695j']/* 'similar 𐙚' */){
            return(
                <div>
                    {this.render_similar_storefronts(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2642cl']/* 'accessibles 📂' */){
            return(
                <div>
                    {this.render_storefront_purchase_accessibles(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2642cn']/* 'variants 🎒' */){
            return(
                <div>
                    {this.render_variants_section(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['2642cw']/* 'purchase-requests 📝' */){
            return this.render_purchase_requests_section(object)
        }
        else if(selected_item == this.props.app_state.loc['2642cy']/* 'bag-receipts 🧾' */){
            return this.render_bag_recepits_section(object)
        }
        else if(selected_item == this.props.app_state.loc['2642dc']/* 'operation-certificates 📜' */){
            return this.render_object_certificates_section(object)
        }
        else if(this.state.navigate_view_storefront_list_detail_tags_object['i'].active == this.props.app_state.loc['2642dd']/* 'refunds' */){
            return this.render_object_refunds_section(object)
        }
    }

    render_post_list_group_if_touch_screen(object){
        var pos = this.state.navigate_view_storefront_list_detail_tags_object['e'][2][0] - 1
        if(this.state.navigate_view_storefront_list_detail_tags_object['i'].active == this.props.app_state.loc['2603']/* 'direct-purchases' */){
            pos = 4
        }
        else if(this.state.navigate_view_storefront_list_detail_tags_object['i'].active == this.props.app_state.loc['2642br']/* 'indexer-orders' */){
            pos = 5
        }
        const handle_change = (value) => {
            const tag_name = this.state.navigate_view_storefront_list_detail_tags_object['e'][1][value+1]
            const current_tag_group = this.state.navigate_view_storefront_list_detail_tags_object['i'].active 
            const first_tag = this.state.navigate_view_storefront_list_detail_tags_object[current_tag_group][1][0]
            
            const clone = structuredClone(this.state.navigate_view_storefront_list_detail_tags_object)
            const tag_object_clone = this.bottom_tags.when_tag_button_clicked(0, first_tag, true, clone)
            const tag_object_clone2 = this.bottom_tags.when_tag_button_clicked(value+1, tag_name, true, tag_object_clone)
            var me = this;
            setTimeout(function() {
                me.setState({navigate_view_storefront_list_detail_tags_object: tag_object_clone2})
            }, (1 * 200));
        }
        return(
            <div>
                <ViewPager tag="main">
                    <Frame className="frame">
                        <Track ref={c => this.track = c} viewsToShow={1} currentView={pos} onViewChange={(e) => handle_change(parseInt(e))} className="track">
                            <View className="view">
                                <div>
                                    {this.render_storefront_main_details_section(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_storefront_authors_catalogue(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_similar_storefronts(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_storefront_message_activity(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_direct_purchases(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_storefront_orders(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_storefront_purchase_accessibles(object)}
                                </div>
                            </View>
                        </Track>
                    </Frame>
                </ViewPager>
            </div>
        )
        
    }

    render_post_list_group_if_touch_screen2(object){
        var pos = this.state.navigate_view_storefront_list_detail_tags_object['e'][2][0] - 1
        const handle_change = (value) => {
            const tag_name = this.state.navigate_view_storefront_list_detail_tags_object['e'][1][value+1]
            const current_tag_group = this.state.navigate_view_storefront_list_detail_tags_object['i'].active 
            const first_tag = this.state.navigate_view_storefront_list_detail_tags_object[current_tag_group][1][0]
            
            const clone = structuredClone(this.state.navigate_view_storefront_list_detail_tags_object)
            const tag_object_clone = this.bottom_tags.when_tag_button_clicked(0, first_tag, true, clone)
            const tag_object_clone2 = this.bottom_tags.when_tag_button_clicked(value+1, tag_name, true, tag_object_clone)
            var me = this;
            setTimeout(function() {
                me.setState({navigate_view_storefront_list_detail_tags_object: tag_object_clone2})
            }, (1 * 200));
        }
        return(
            <div>
                <ViewPager tag="main">
                    <Frame className="frame">
                        <Track ref={c => this.track = c} viewsToShow={1} currentView={pos} onViewChange={(e) => handle_change(parseInt(e))} className="track">
                            <View className="view">
                                <div>
                                    {this.render_storefront_main_details_section(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_storefront_auction_bids(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_storefront_authors_catalogue(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_storefront_message_activity(object)}
                                </div>
                            </View>
                        </Track>
                    </Frame>
                </ViewPager>
            </div>
        )
        
    }












    render_storefront_main_details_section(object){
        var background_color = this.props.theme['card_background_color']
        var he = this.props.height-50        
        var item = this.get_storefront_details_data(object)
        var items = object['ipfs'] == null ? [] : object['ipfs'].entered_objects
        var composition_type = object['ipfs'].composition_type == null ? 'items' : this.get_selected_item(object['ipfs'].composition_type, 'e')
        var variants = object['ipfs'].variants == null ? [] : object['ipfs'].variants

        var sale_type = object['ipfs'].get_option_storefront_type_object == null ? this.props.app_state.loc['535ai']/* 'sale' */ : this.get_selected_item(object['ipfs'].get_option_storefront_type_object, 'e')

        var sale_type_id = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')
        
        return(
            <div style={{'background-color': background_color, 'border-radius': '15px','margin':'5px 10px 2px 10px', 'padding':'0px 15px 0px 15px'}}>
                <div style={{ 'overflow-y': 'auto', 'overflow-x': 'hidden', height: he, padding:'0px 0px 0px 0px'}}>
                    {this.render_storefront_item_art_if_any(object)}
                    {this.render_detail_item('1', item['tags'])}
                    <div style={{height: 10}}/>
                    <div onClick={() => this.copy_id_to_clipboard(object)}>
                        {this.render_detail_item('3', item['id'])}
                    </div>
                    <div style={{height: 10}}/>
                    {this.render_object_views(object)}
                    {this.show_moderator_note_if_any(object)}
                    {this.render_post_state(object)}
                    {this.render_ratings_if_any(object)}
                    <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }}>
                        {this.render_detail_item('2', item['age'])}
                    </div>
                    <div style={{height: 10}}/>

                    {this.render_detail_item('3', {'title':composition_type, 'details':this.props.app_state.loc['2606']/* 'Set Denomination' */, 'size':'l'})}
                    {this.render_detail_item('0')}

                    <div onClick={() => this.add_to_contacts2(object)}>
                        {this.render_detail_item('3', {'title':''+this.get_senders_name(object['event'].returnValues.p5, object), 'details':this.props.app_state.loc['2607']/* 'Author Seller' */, 'size':'l'})}
                    </div>
                    <div style={{height: 10}}/>

                    {this.render_direct_purchases_if_any(object)}

                    {this.render_detail_item('3', {'title':''+this.get_senders_name(object['ipfs'].target_receiver, object), 'details':this.props.app_state.loc['2608']/* Target Payment Recipient' */, 'size':'l'})}

                    {this.render_fulfilment_accounts_if_any(object)}
                    <div style={{height: 10}}/>

                    {sale_type_id == 1 && (
                        <div>
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['2611']/* 'Fulfilment Location' */, 'details':object['ipfs'].fulfilment_location, 'size':'l'})}
                            <div style={{height: 10}}/>
                        </div>
                    )}
                    
                    {this.render_storefront_location_info(object)}
                    
                    {this.render_detail_item('3', {'title':capitalizeFirstLetter(sale_type), 'details':this.props.app_state.loc['535ak']/* Storefront Type */, 'size':'l'})}

                    {this.render_auction_expiry_time(object)}

                    {this.render_auction_bid_count(object)}

                    {this.render_auction_participation_fees_if_any(object)}

                    {this.render_detail_item('0')}
                    {this.render_item_data(items)} 
                    {this.render_item_images(object)}
                    {this.render_selected_links(object)}
                    {this.render_pdf_files_if_any(object)}
                    {this.render_zip_files_if_any(object)}

                    <div style={{height: 10}}/>
                    {this.render_markdown_if_any(object)}
                    
                    {/* {this.render_detail_item('3', {'title':variants.length+this.props.app_state.loc['2612']' variants', 'details':this.props.app_state.loc['2613']'To choose from.' , 'size':'l'})}
                    <div style={{height: 5}}/>
                    {this.render_item_variants(object, composition_type)} 
                    <div style={{height: 10}}/> */}
                    {this.render_chatroom_enabled_message(object)}

                    {this.render_out_of_stock_message_if_any(object)}   

                    {this.render_storefront_traffic_metrics(object)}  

                    {this.render_object_tag_price_info(object)}           

                    {this.render_add_to_bag_button(object)}

                    {this.render_direct_purchase_button(object)}

                    {this.render_purchase_via_contract_button(object)}

                    {this.render_bid_in_auction_button(object)}

                    {this.render_fulfil_bid_in_auction_button(object)}

                    {this.render_out_of_stock_switch(object)}

                    {this.render_edit_object_button(object)}

                    {this.render_update_order_statuses_in_bulk_button(object)}

                    {this.render_export_direct_purchases_button(object)}
                    
                    {this.render_message_if_blocked_by_sender(object)}

                    {this.render_pin_storefront_button(object)}

                    {this.render_block_post_button(object)}

                    {this.render_follow_unfollow_author_button(object)}
                    
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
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
                        {this.props.render_object_view_count_message(hits, e5_id, this.get_object_views_footer(object))}
                    </div>
                    <div style={{height: 10}}/>
                    {this.render_object_views_chart_if_enabled(e5_id)}
                </div>
            )
        }
    }

    get_object_views_footer(object){
        const my_country =  this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address] != null ? this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address].my_original_country : this.props.app_state.device_country;

        const my_city = this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address] != null ? this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address].my_original_city : this.props.app_state.device_city;

        const post_country = object['ipfs']['my_country']
        const post_city = object['ipfs']['my_city']

        if(post_country == null || post_city == null) return;

        if(post_country == my_country) return;

        return `${post_city} • ${post_country}`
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
                else if(object['ipfs'].fulfilment_location.includes(keyword_target)){
                    hit_count++
                }
                else{
                    const matching_entered_text_objects = object['ipfs'].entered_text_objects.filter(text_object => text_object['text'].includes(keyword_target));
                    
                    if(matching_entered_text_objects.length > 0){
                        hit_count ++
                    }
                    else if(object['ipfs'].markdown != null && object['ipfs'].markdown.includes(keyword_target)){
                        hit_count++
                    }
                    else if(object['ipfs'].entered_genre_text != null && object['ipfs'].entered_genre_text.includes(keyword_target)){
                        hit_count++
                    }
                    else if(object['ipfs'].entered_year_recorded_text != null && object['ipfs'].entered_year_recorded_text.includes(keyword_target)){
                        hit_count++
                    }
                    else if(object['ipfs'].entered_author_text != null && object['ipfs'].entered_author_text.includes(keyword_target)){
                        hit_count++
                    }
                    else if(object['ipfs'].entered_copyright_text != null && object['ipfs'].entered_copyright_text.includes(keyword_target)){
                        hit_count++
                    }
                    else if(object['ipfs'].entered_comment_text != null && object['ipfs'].entered_comment_text.includes(keyword_target)){
                        hit_count++
                    }
                    else{
                        if(object['ipfs'].songs != null){
                            const matching_songs = object['ipfs'].songs.filter(song => (song['song_title'].includes(keyword_target) || song['song_composer'].includes(keyword_target) || song['credits'].includes(keyword_target)));
                            
                            if(matching_songs.length > 0){
                                hit_count ++
                            }
                        }
                        else if(object['ipfs'].videos != null){
                            const matching_videos = object['ipfs'].videos.filter(video => (video['video_title'].includes(keyword_target) || video['video_composer'].includes(keyword_target)));
                            
                            if(matching_videos.length > 0){
                                hit_count ++
                            }
                        }
                        else if(object['ipfs'].variants != null){
                            const matching_variants = object['ipfs'].variants.filter(variant => (variant['variant_description'].includes(keyword_target)));
                            
                            if(matching_variants.length > 0){
                                hit_count ++
                            }
                        }
                    }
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

    render_ratings_if_any(object){
        var messages = this.get_convo_messages(object)
        var rating_obj = this.get_average_rating(messages)
        var rating = rating_obj.rating
        var count = rating_obj.count
        if(rating == -1) return;
        var message = this.props.app_state.loc['a2527bz']/* '$ Ratings.' */.replace('$', this.format_count(count))

        return(
            <div>
                {this.render_detail_item('15',{'rating': rating, 'rating_total':5.0, 'message':message})}
                <div style={{height:10}}/>
            </div>
        )
    }

    format_count(view_count){
        if(view_count > 1_000_000_000){
            var val = (view_count/1_000_000_000).toFixed(1)
            if(val > 10) val = val.toFixed(0)
            return `${val}B`
        } 
        else if(view_count > 1_000_000){
            var val = (view_count/1_000_000).toFixed(1)
            if(val > 10) val = val.toFixed(0)
            return `${val}M`
        }
        else if(view_count > 1_000){
            var val = (view_count/1_000).toFixed(1)
            if(val > 10) val = val.toFixed(0)
            return `${val}K`
        }
        else {
            return view_count
        }
    }

    get_average_rating(number_of_replies){
        const account_rating_data = {}
        number_of_replies.forEach(item => {
            if(item['rating'] != null){
                account_rating_data[item['sender_e5']+':'+item['sender']] = item['rating']
            }
        });
        var total = 0
        const keys = Object.keys(account_rating_data)
        if(keys.length == 0){
            return {rating: -1, count: keys}
        }
        keys.forEach(user => {
            total += account_rating_data[user]
        });

        return {rating: (total / keys.length), count: keys}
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
                    <div onClick={() => this.props.perform_translation_of_specific_object(object)}>
                        {/* {this.render_detail_item('3', {'text':text, 'textsize':'13px', 'font':this.props.app_state.font})} */}
                        {this.render_detail_item('3', {'title':text, 'details':from, 'size':'l', 'footer':footer})}
                        <div style={{height:10}}/>
                    </div>
                )
            }
        }
    }

    render_follow_unfollow_author_button(object){
        const me = this.props.app_state.user_account_id[object['e5']] || 1
        if(object['author'] == me) return;
        
        var author_id = object['event'].returnValues.p5
        var follow_id = object['e5'] + ':' + author_id
        var followed_accounts = this.props.app_state.followed_accounts

        if(followed_accounts.includes(follow_id)){
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['a2527bp']/* 'Unfollow Post Author' */, 'details':this.props.app_state.loc['a2527bo']/* 'Stop showing posts made by this author in my following feed.' */})}
                    <div style={{height:10}}/>
                    <div onClick={()=> this.props.follow_unfollow_post_author(author_id, object['e5'])}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527bp']/* 'Unfollow Post Author' */, 'action':''},)}
                    </div>
                </div>
            )
        }else{
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['a2527bn']/* 'Follow Post Author' */, 'details':this.props.app_state.loc['a2527bo']/* 'Show posts made by this author in my following feed.' */})}
                    <div style={{height:10}}/>
                    <div onClick={()=> this.props.follow_unfollow_post_author(author_id, object['e5']) }>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527bn']/* 'Follow Post Author' */, 'action':''},)}
                    </div>
                </div>
            )
        }
    }

    is_object_blocked_by_me(object){
        return this.props.app_state.posts_blocked_by_me.includes(object['e5_id'])
    }

    render_message_if_blocked_by_sender(object){
        if(!this.is_object_blocked_by_me(object)){
            return;
        }
        return(
            <div>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['c2527bk']/* '🙅 Post Blocked */, 'details':this.props.app_state.loc['c2527bl']/* 'The post has been blocked for you and your followers. */, 'size':'l'})}
                <div style={{height: 10}}/>
            </div>
        )
    }

    render_block_post_button(object){
        const me = this.props.app_state.user_account_id[object['e5']] || 1
        if(object['author'] == me) return;
        
        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'title':this.props.app_state.loc['c2527bh']/* 'Block Post. */, 'details':this.props.app_state.loc['c2527bi']/* 'Block this post from being viewed by your followers.' */, 'size':'l'})}
                <div style={{height:10}}/>
                <div onClick={()=>this.block_post(object)}>
                    {this.render_detail_item('5', {'text':this.props.app_state.loc['c2527bj']/* 'Block' */, 'action':''})}
                </div>
            </div>
        )
    }

    block_post(object){
        this.props.block_post(object)
    }

    render_markdown_if_any(object){
        var state = object['ipfs']
        if(state.markdown != null && state.markdown != ''){
            return(
                <div>
                    {this.render_detail_item('13', {'source':state.markdown})}
                </div>
            )
        }
    }

    render_zip_files_if_any(object){
        var state = object['ipfs']
        if(state.entered_zip_objects != null && state.entered_zip_objects.length > 0){
            return(
                <div>
                    {this.render_zips_part(state.entered_zip_objects)}
                </div>
            )
        }
    }

    render_zips_part(entered_zip_objects){
        var items = [].concat(entered_zip_objects)

        if(items.length == 0) return;
        
        return(
            <div style={{'margin':'0px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={()=>this.when_uploaded_zip_item_clicked(item)}>
                            {this.render_uploaded_zip_file(item, index)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    render_uploaded_zip_file(item, index){
        var ecid_obj = this.get_cid_split(item)
        if(this.props.app_state.uploaded_data[ecid_obj['filetype']] == null  || this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']] == null) return
        var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
        //
        var formatted_size = this.format_data_size(data['size'])
        var fs = formatted_size['size']+' '+formatted_size['unit']
        var title = data['type']+' • '+fs+' • '+this.get_time_difference(data['id']/1000)+this.props.app_state.loc['1593bx']/* ' ago.' */;
        title = fs;
        var details = start_and_end(data['name'])
        var thumbnail = this.props.app_state.static_assets['zip_file']

        return(
            <div>
                {this.render_detail_item('8', {'details':title,'title':details, 'size':'s', 'image':thumbnail, 'border_radius':'15%',})}
            </div>
        )
    }

    when_uploaded_zip_item_clicked(item){
        this.props.when_zip_file_opened(item)
    }

    render_pdf_files_if_any(object){
        var state = object['ipfs']
        if(state.entered_pdf_objects != null && state.entered_pdf_objects.length > 0){
            return(
                <div>
                    {this.render_pdfs_part(state.entered_pdf_objects)}
                </div>
            )
        }
    }

    render_pdfs_part(entered_pdf_objects){
        var items = [].concat(entered_pdf_objects)

        return(
            <div style={{'margin':'0px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={()=>this.when_uploaded_pdf_item_clicked(item)}>
                            {this.render_uploaded_file(item, index)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    when_uploaded_pdf_item_clicked(item){
        this.props.when_pdf_file_opened(item)
    }

    render_uploaded_file(item, index){
        var ecid_obj = this.get_cid_split(item)
        if(this.props.app_state.uploaded_data[ecid_obj['filetype']] == null || this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']] == null) return
        var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
        //
        var formatted_size = this.format_data_size(data['size'])
        var fs = formatted_size['size']+' '+formatted_size['unit']
        var title = data['type']+' • '+fs+' • '+this.get_time_difference(data['id']/1000)+this.props.app_state.loc['1593bx']/* ' ago.' */;
        title = fs;
        var details = start_and_end2(data['name'])
        var thumbnail = data['thumbnail']

        return(
            <div>
                {this.render_detail_item('8', {'details':title,'title':details, 'size':'s', 'image':thumbnail, 'border_radius':'15%',})}
            </div>
        )
    }

    format_data_size(size){
        if(bigInt(size).greater(bigInt(1024).pow(8))){
            var mod = bigInt(size).mod(bigInt(1024).pow(8)).toString().toLocaleString('fullwide', {useGrouping:false})
            var prim = bigInt(size).divide(bigInt(1024).pow(8)).toString().toLocaleString('fullwide', {useGrouping:false})
            var value = mod+'.'+prim
            return {'size':parseFloat(value).toFixed(3), 'unit':'YBs'}
        }
        else if(bigInt(size).greater(bigInt(1024).pow(7))){
            var mod = bigInt(size).mod(bigInt(1024).pow(7)).toString().toLocaleString('fullwide', {useGrouping:false})
            var prim = bigInt(size).divide(bigInt(1024).pow(7)).toString().toLocaleString('fullwide', {useGrouping:false})
            var value = mod+'.'+prim
            return {'size':parseFloat(value).toFixed(3), 'unit':'ZBs'}
        }
        else if(bigInt(size).greater(bigInt(1024).pow(6))){
            var mod = bigInt(size).mod(bigInt(1024).pow(6)).toString().toLocaleString('fullwide', {useGrouping:false})
            var prim = bigInt(size).divide(bigInt(1024).pow(6)).toString().toLocaleString('fullwide', {useGrouping:false})
            var value = mod+'.'+prim
            return {'size':parseFloat(value).toFixed(3), 'unit':'EBs'}
        }
        else if(bigInt(size).greater(bigInt(1024).pow(5))){
            var mod = bigInt(size).mod(bigInt(1024).pow(5)).toString().toLocaleString('fullwide', {useGrouping:false})
            var prim = bigInt(size).divide(bigInt(1024).pow(5)).toString().toLocaleString('fullwide', {useGrouping:false})
            var value = mod+'.'+prim
            return {'size':parseFloat(value).toFixed(3), 'unit':'PBs'}
        }
        else if(size > (1024*1024*1024*1024)){
            return {'size':parseFloat(size/(1024*1024*1024*1024)).toFixed(3), 'unit':'TBs'}
        }
        else if(size > (1024*1024*1024)){
            return {'size':parseFloat(size/(1024*1024*1024)).toFixed(3), 'unit':'GBs'}
        }
        else if(size > (1024*1024)){
            return {'size':parseFloat(size/(1024*1024)).toFixed(3), 'unit':'MBs'}
        }
        else if(size > 1024){
            return {'size':parseFloat(size/1024).toFixed(3), 'unit':'KBs'}
        }
        else{
            return {'size':size, 'unit':'bytes'}
        }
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



    render_auction_expiry_time(object){
        var sale_type = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')

        if(sale_type == 1){
            return;
        }

        return(
            <div>
                <div style={{height: 10}}/>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2642h']/* 'Auction Expiry Time.' */+' '+this.get_time_diff(object['ipfs'].auction_expiry_time - Date.now()/1000), 'details':''+(new Date(object['ipfs'].auction_expiry_time*1000)), 'size':'l'})}
            </div>
        )
    }

    render_auction_bid_count(object){
        var bids = this.props.app_state.storefront_auction_bids[object['e5_id']]
        if(bids == null || bids.length == 0) return;

        return(
            <div>
                <div style={{height: 10}}/>
                {this.render_detail_item('3', {'title':number_with_commas(bids.length), 'details':this.props.app_state.loc['2642l']/* 'Number of Bids.' */, 'size':'l'})}
            </div>
        )
    }

    render_auction_participation_fees_if_any(object){
        var sale_type = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')

        if(sale_type == 1){
            return;
        }
        
        var items = object['ipfs'].price_data2 == null ? [] : [].concat(object['ipfs'].price_data2)
        if(items.length == 0){
            items = [0, 1, 2]
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2642e']/* ' Auction Participation Fees' */, 'details':this.props.app_state.loc['2642f']/* 'No fee was set by the auctioneer' */, 'size':'l'})}
                    <div style={{height: 10}}/>
                    <div style={{overflow: 'auto'}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    <div style={{height:60, width:'100%', 'background-color': this.props.theme['view_group_card_item_background'], 'border-radius': '15px','padding':'10px 0px 10px 10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                                        <div style={{'margin':'10px 20px 10px 0px'}}>
                                            <img alt="" src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div> 
            )
        }
        return(
            <div style={{}}>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2642e']/* ' Auction Participation Fees' */, 'details':this.props.app_state.loc['2642g']/* 'Below are the fees set by the auctioneer to participate in the auction.' */, 'size':'l'})}
                <div style={{height: 10}}/>
                <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                    {items.map((item, index) => (
                        <li style={{'padding': '3px 0px 3px 0px'}}>
                            <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 5px 5px 5px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+item['id']], 'number':item['amount'], 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item['id']]})}>
                                {this.render_detail_item('2', { 'style':'l', 'title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+item['id']], 'subtitle':this.format_power_figure(item['amount']), 'barwidth':this.calculate_bar_width(item['amount']), 'number':this.format_account_balance_figure(item['amount']), 'barcolor':'', 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item['id']], })}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        )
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













    render_storefront_location_info(object){
        if(object['ipfs'].pins != null && object['ipfs'].pins.length > 0){
            const pins = object['ipfs'].pins
            return(
                <div>
                    <div style={{height:10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2064k']/* 'Included Locations Pins.' */, 'details':this.props.app_state.loc['2064l']/* 'Some locations have been included in the object. */, 'size':'l'})}
                    <div style={{height:10}}/>

                    <div onClick={() => this.props.show_view_map_location_pins(pins)}>
                        <LocationViewer ref={this.locationPickerRef} height={270} theme={this.props.theme['map_theme']} center={this.get_default_center()} pins={pins} size={'l'} input_enabled={false}
                        />
                    </div>
                    <div style={{height:10}}/>
                    {this.render_selected_pins(pins)}
                    {this.render_detail_item('0')}
                </div>
            )
        }
    }

    get_default_center(){
        const my_city = this.props.app_state.device_city.toLowerCase()
        var all_cities = this.props.app_state.all_cities
        var specific_cities_objects = all_cities.filter(function (el) {
            return (el['city'].startsWith(my_city) || el['city'] == my_city)
        });

        if(specific_cities_objects.length > 0){
            var city_obj = specific_cities_objects[0];
            return { lat: city_obj['lat'], lon: city_obj['lon'] }
        }
        else{
            return { lat: 51.505, lon: -0.09 }
        }
    }

    render_selected_pins(pins){
        var items = [].concat(pins)
        return(
            <div>
                <div style={{'margin':'3px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                    <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                        {items.reverse().map((item, index) => (
                            <li style={{'display': 'inline-block', 'margin': '0px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                                {this.render_pin_item(item)}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        )
    }

    render_pin_item(item){
        const title = item['id']
        const details = item['description'] == '' ? this.props.app_state.loc['284q']/* 'latitude: $, longitude: %' */.replace('$', item['lat']).replace('%', item['lng']) : this.truncate(item['description'], 17)
        return(
            <div onClick={() => this.when_pin_item_clicked2(item)}>
                {this.render_detail_item('3', {'title':title, 'details':details, 'size':'s'})}
            </div>
        )
    }

    when_pin_item_clicked2(item){
        const location_data = { lat: item['lat'], lon: item['lng'] }
        this.locationPickerRef.current?.set_center(location_data);
    }








    render_direct_purchases_if_any(object){
        const purchases = this.props.app_state.direct_purchases[object['id']] == null ? [] : this.props.app_state.direct_purchases[object['id']]
        if(purchases.length == 0) return

        const fulfilment_data = this.props.app_state.direct_purchase_fulfilments[object['id']] == null ? [] : this.props.app_state.direct_purchase_fulfilments[object['id']]

        const fulfilled_items = []
        purchases.forEach(item => {
            var signature = fulfilment_data[item['signature_data']]
            if(signature != null){
                //item is unfulfilled
                fulfilled_items.push(item)
            }
        });

        var rate = 0
        if(fulfilled_items.length > 0){
            rate = ((fulfilled_items.length / purchases.length) * 100).toFixed(2)
        }

        var star = ''
        if(rate > 97 && purchases.length > 35){
            star = '🌟 '
        }

        return(
            <div>
                {this.render_detail_item('3', {'title':''+number_with_commas(purchases.length), 'details':this.props.app_state.loc['2642a']/* 'Direct Purchases.' */, 'size':'l'})}
                <div style={{height: 10}}/>

                {this.render_detail_item('3', {'title':''+number_with_commas(fulfilled_items.length), 'details':this.props.app_state.loc['2642t']/* 'Fulfilment Signatures Found.' */, 'size':'l'})}
                <div style={{height: 10}}/>

                {this.render_detail_item('3', {'title':star+rate+'%', 'details':this.props.app_state.loc['2642u']/* 'Fulfilment Rate.' */, 'size':'l'})}
                <div style={{height: 10}}/>
            </div>
        )
    }

    render_storefront_item_art_if_any(object){
        if(object['ipfs'].storefront_item_art != null){
            return(
                <div>
                    {this.render_detail_item('7', {'header':'', 'subtitle':'', 'image':object['ipfs'].storefront_item_art})}
                </div>
            )
        }
    }

    render_item_variants(object, composition_type){
        var items = [].concat(object['ipfs'].variants)
         
        return(
            <div style={{'margin':'0px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                            {this.render_item(item, composition_type)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    render_item(variant_in_store, composition_type){
        if(variant_in_store['image_data']['data'] != null && variant_in_store['image_data']['data']['images'] != null && variant_in_store['image_data']['data']['images'].length > 0){
            var image = variant_in_store['image_data']['data']['images'][0]
            return(
                <div>
                    {this.render_detail_item('8',{'title':this.format_account_balance_figure(variant_in_store['available_unit_count'])+' '+composition_type, 'details':this.truncate(variant_in_store['variant_description'], 15),'size':'s', 'image':image, 'border_radius':'4px', 'image_width':'auto'})}
                </div>
            )
        }else{
            var image = this.props.app_state.static_assets['empty_image']
            return(
                <div>
                    {this.render_detail_item('8',{'title':this.format_account_balance_figure(variant_in_store['available_unit_count'])+' '+composition_type, 'details':this.truncate(variant_in_store['variant_description'], 15),'size':'s', 'image':image, 'border_radius':'4px', 'image_width':'auto'})}
                </div>
            )
        }
    }

    render_fulfilment_accounts_if_any(object){
        if(object['ipfs'].fulfilment_accounts.length == 0) return;
        return(
            <div>
                <div style={{height: 10}}/>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2609']/* 'Fulfilment Accounts' */, 'details':this.props.app_state.loc['2610']/* 'The accounts involved with shipping and fulfilling direct purchase orders from clients.' */, 'size':'l'})}
                <div style={{height: 2}}/>
                {this.render_fulfilment_accounts(object)}
            </div>
        )
    }

    render_selected_links(object){
        if(object['ipfs'].added_links == null) return;
        var items = [].concat(object['ipfs'].added_links).reverse()

        return(
            <div style={{'margin':'0px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={()=>this.when_link_item_clicked(item, object)}>
                            {this.render_detail_item('3', {'title':this.get_title(item), 'details':this.truncate(item['title'], 15), 'size':'s', 'padding':'7px 12px 7px 12px'})}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    truncate(source, size) {
        var firstLine = source.includes("\n") ? source.split("\n")[0] : source;
        return firstLine.length > size ? firstLine.slice(0, size - 1) + "…" : firstLine;
    }

    get_title(item){
        var obj = {'contract':'📑', 'job':'💼', 'contractor':'👷🏻‍♀️', 'storefront':'🏪','subscription':'🎫', 'post':'📰','channel':'📡','token':'🪙', 'proposal':'🧎'}
        var item_id = ((item['e5']).toUpperCase()+' • '+item['id'])
        return `${obj[item['type']]} ${item_id}`
    }


    when_link_item_clicked(item, object){
        this.props.open_e5_link(item, object)
    }

    render_fulfilment_accounts(object){
        var items = [].concat(object['ipfs'].fulfilment_accounts)
        var background_color = this.props.theme['card_background_color']
        var card_shadow_color = this.props.theme['card_shadow_color']
        return(
            <div style={{'margin':'0px 0px 0px 0px','padding': '0px 0px 0px 0px', width: '97%', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '13px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '5px 5px 5px 5px', '-ms-overflow-style':'none'}}>
                            {this.render_detail_item('3', {'title':this.get_senders_name(item, object), 'details':item, 'size':'s'})}
                        </li>
                    ))}
                </ul>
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

    render_pin_storefront_button(object){
        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2614']/* 'Pin the storefront item to your feed.' */, 'title':this.props.app_state.loc['2615']/* '📌 Pin Item' */})}
                <div style={{height:10}}/>
                <div onClick={()=> this.when_pin_item_clicked(object)}>
                    {this.render_detail_item('5', {'text':this.props.app_state.loc['2616']/* 'Pin/Unpin Item' */, 'action':''},)}
                </div>
            </div>
        )
    }

    when_pin_item_clicked(object){
        this.props.pin_item(object)
    }

    render_chatroom_enabled_message(object){
        var setting = this.get_selected_item2(object['ipfs'].chatroom_enabled_tags_object, 'e')
        if(setting == 1){
            return(
                <div>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2617']/* Activity Section Enabled' */, 'details':this.props.app_state.loc['2618']/* 'You can leave a product review message in the activity section' */, 'size':'l'})}
                </div>
            )
        }else{
            return(
                <div>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2619']/* 'Activity Section Disabled' */, 'details':this.props.app_state.loc['2620']/* 'The activity section has been disabled by the storefront owner' */, 'size':'l'})}
                </div>
            )
        }
    }

    render_out_of_stock_message_if_any(object){
        var item_in_stock = object['ipfs'].get_storefront_item_in_stock_option == null ? 1 : this.get_selected_item2(object['ipfs'].get_storefront_item_in_stock_option, 'e')

        var sale_type = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')

        if(sale_type == 2){
            return;
        }

        const out_of_stock_items = this.props.app_state.contractor_availability_info[object['e5_id']]
        if(out_of_stock_items == null){
            return;
        }
        else if(out_of_stock_items.length == object['ipfs'].variants.length){
            return(
                <div>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2623']/* 'Out of Stock' */, 'details':this.props.app_state.loc['2624']/* 'The item is not available for purchasing.' */, 'size':'l'})}
                </div>
            )
        }

        if(item_in_stock == 1){
            return(
                <div>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2621']/* 'In Stock' */, 'details':this.props.app_state.loc['2622']/* 'The item is available for purchasing.' */, 'size':'l'})}
                </div>
            )
        }else{
            return(
                <div>
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2623']/* 'Out of Stock' */, 'details':this.props.app_state.loc['2624']/* 'The item is not available for purchasing.' */, 'size':'l'})}
                </div>
            )
        }
    }

    render_add_to_bag_button(object){
        var item_in_stock = object['ipfs'].get_storefront_item_in_stock_option == null ? 1/* 'in-stock' */ : this.get_selected_item2(object['ipfs'].get_storefront_item_in_stock_option, 'e')

        var sale_type = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')

        var bags_enabled = object['ipfs'].get_purchase_through_bags_tags_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_purchase_through_bags_tags_object, 'e')

        if(sale_type == 2){
            return;
        }

        const out_of_stock_items = this.props.app_state.contractor_availability_info[object['e5_id']]
        if(out_of_stock_items == null){
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2625']/* 'Add the item to your shopping bag.' */, 'title':this.props.app_state.loc['2626']/* '✚ Add to Bag' */})}
                    <div style={{height:10}}/>
                    {this.render_small_skeleton_object()}
                </div>
            )
        }
        else if(out_of_stock_items.length == object['ipfs'].variants.length){
            return;
        }
        
        if(item_in_stock == 1/* 'in-stock' */ && bags_enabled == 1 && this.is_object_still_keyword_valid(object)){
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2625']/* 'Add the item to your shopping bag.' */, 'title':this.props.app_state.loc['2626']/* '✚ Add to Bag' */})}
                    <div style={{height:10}}/>
                    <div onClick={()=> this.open_add_to_bag(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2626']/* 'Add to Bag' */, 'action':''},)}
                    </div>
                </div>
            )
        }
    }

    render_direct_purchase_button(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item];
        var direct_purchase_option = object['ipfs'].purchase_option_tags_object == null ? 2/* 'disabled' */ : this.get_selected_item2(object['ipfs'].purchase_option_tags_object, 'e')

        var item_in_stock = object['ipfs'].get_storefront_item_in_stock_option == null ? 1/* 'in-stock' */ : this.get_selected_item2(object['ipfs'].get_storefront_item_in_stock_option, 'e')

        var my_account = this.props.app_state.user_account_id[object['e5']] == null ? 1 : this.props.app_state.user_account_id[object['e5']]

        var sale_type = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')

        if(sale_type == 2){
            return;
        }

        const out_of_stock_items = this.props.app_state.contractor_availability_info[object['e5_id']]
        if(out_of_stock_items == null){
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2627']/* 'Purchase the item directly from the seller.' */, 'title':this.props.app_state.loc['2628']/* '🛒 Direct Purchase' */})}
                    <div style={{height:10}}/>
                    {this.render_small_skeleton_object()}
                </div>
            )
            return 
        }
        else if(out_of_stock_items.length == object['ipfs'].variants.length){
            return;
        }

        if(direct_purchase_option == 1/* 'enabled' */ && item_in_stock == 1/* 'in-stock' */ /* && object['event'].returnValues.p5 != my_account.toString() */ && this.is_object_still_keyword_valid(object)){
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2627']/* 'Purchase the item directly from the seller.' */, 'title':this.props.app_state.loc['2628']/* '🛒 Direct Purchase' */})}
                    <div style={{height:10}}/>
                    <div onClick={()=> this.open_direct_purchase(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2629']/* 'Purchase' */, 'action':''},)}
                    </div>
                </div>
            )
        }
        
    }

    render_purchase_via_contract_button(object){
        var direct_purchase_option = object['ipfs'].purchase_option_tags_object == null ? 2/* 'disabled' */ : this.get_selected_item2(object['ipfs'].purchase_option_tags_object, 'e')

        var item_in_stock = object['ipfs'].get_storefront_item_in_stock_option == null ? 1/* 'in-stock' */ : this.get_selected_item2(object['ipfs'].get_storefront_item_in_stock_option, 'e')

        var purchase_via_contract_enabled = object['ipfs'].get_purchase_contracts_enabled_tags_object == null ? 0/* 'e' */ : this.get_selected_item2(object['ipfs'].get_purchase_contracts_enabled_tags_object, 'e')

        var my_account = this.props.app_state.user_account_id[object['e5']] == null ? 1 : this.props.app_state.user_account_id[object['e5']]

        var sale_type = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')

        if(sale_type == 2){
            return;
        }
        else if(purchase_via_contract_enabled == 0){
            return;
        }

        const out_of_stock_items = this.props.app_state.contractor_availability_info[object['e5_id']]
        if(out_of_stock_items == null){
            return;
        }
        else if(out_of_stock_items.length == object['ipfs'].variants.length){
            return;
        }
        

        if(direct_purchase_option == 1/* 'enabled' */ && item_in_stock == 1/* 'in-stock' */ && object['event'].returnValues.p5 != my_account.toString() && this.is_object_still_keyword_valid(object)){
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2642cu']/* 'Send an offer to purchase the item using the seller\'s purchase contract with predefined conditions.' */, 'title':this.props.app_state.loc['2642ct']/* '📑 Contract Purchase' */})}
                    <div style={{height:10}}/>
                    <div onClick={()=> this.open_send_purchase_request_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2642cv']/* 'Create Offer' */, 'action':''},)}
                    </div>
                </div>
            )
        }
    }

    open_send_purchase_request_ui(object){
        this.props.open_send_purchase_request_ui(object)
    }

    render_edit_object_button(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item];
        var my_account = this.props.app_state.user_account_id[object['e5']] == null ? 1 : this.props.app_state.user_account_id[object['e5']]
        if(object['event'].returnValues.p5 == my_account.toString()){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2630']/* 'Edit Storefront Post' */, 'details':this.props.app_state.loc['2631']/* 'Change the basic details for your Storefront Post' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_basic_edit_object_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2632']/* 'Edit Item' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    render_export_direct_purchases_button(object){
        var my_account = this.props.app_state.user_account_id[object['e5']] == null ? 1 : this.props.app_state.user_account_id[object['e5']]
        var direct_purchases = this.props.app_state.direct_purchases[object['id']] || []
        if(object['event'].returnValues.p5 == my_account.toString() && direct_purchases.length > 0){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2642v']/* '↓ Export Direct Purchase Info.' */, 'details':this.props.app_state.loc['2642w']/* 'Export all the direct purchase information from a certain date and time.' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_export_direct_purchase_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2642x']/* 'Export' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    render_update_order_statuses_in_bulk_button(object){
        var my_account = this.props.app_state.user_account_id[object['e5']] == null ? 1 : this.props.app_state.user_account_id[object['e5']]
        if(object['event'].returnValues.p5 == my_account.toString()){
            const current_progress = this.props.app_state.bulk_update_progress_data[object['e5_id']]
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2642dn']/* '📝 Bulk Update Order Statuses.' */, 'details':this.props.app_state.loc['2642do']/* 'Update the order statuses of multiple orders in your logs if they share a similar update status.' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_bulk_update_direct_purchases_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2642dp']/* 'Begin. */, 'action':''})}
                    </div>
                    {current_progress != null && (
                        <div>
                            {this.render_detail_item('10', {'text':this.props.app_state.loc['3121j']/* 'Progress $' */.replace('$', (current_progress * 100).toFixed(2)), 'textsize':'11px', 'font':this.props.app_state.font})}
                        </div>
                    )}
                </div>
            )
        }
    }

    open_export_direct_purchase_ui(object){
        this.props.show_dialog_bottomsheet({'object':object}, 'export_direct_purchases')
    }

    open_bulk_update_direct_purchases_ui(object){
        this.props.show_view_bulk_update_order_statuses(object)
    }


    open_basic_edit_object_ui(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item];
        this.props.open_edit_object('4', object)
    }

    open_add_to_bag(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        this.props.open_add_to_bag(object)
    }

    open_direct_purchase(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        this.props.open_direct_purchase(object)
    }

    render_set_storefront_prices_list_part(object){
        var middle = this.props.height-500;
        var size = this.props.size;
        if(size == 'm'){
            middle = this.props.height-100;
        }
        // var object = this.get_storefront_items()[this.props.selected_storefront_item];
        var items = [].concat(object['ipfs'].price_data)

        if(items.length == 0){
            items = [0,3,0]
            return(
                <div style={{overflow: 'auto', maxHeight: middle}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        {items.map((item, index) => (
                            <li style={{'padding': '5px'}} onClick={()=>console.log()}>
                                <div style={{height:60, width:'100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px','padding':'10px 0px 10px 10px', 'display': 'flex', 'align-items':'center','justify-content':'center'}}>
                                    <div style={{'margin':'10px 20px 10px 0px'}}>
                                        <img src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )
        }else{
            return(
                <div style={{overflow: 'auto', maxHeight: middle}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        {items.reverse().map((item, index) => (
                            <li style={{'padding': '5px 0px 5px 0px'}}>
                                <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 5px 5px 5px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+item['id']], 'number':item['amount'], 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item['id']]})}>
                                    {this.render_detail_item('2', { 'style':'l', 'title':this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+item['id']], 'subtitle':this.format_power_figure(item['amount']), 'barwidth':this.calculate_bar_width(item['amount']), 'number':this.format_account_balance_figure(item['amount']), 'barcolor':'', 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item['id']], })}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )
        }
        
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

    get_storefront_items(){
       return this.props.get_storefront_items('')
    }

    render_item_data(items){
        var middle = this.props.height-200;
        var size = this.props.size;
        if(size == 'm'){
            middle = this.props.height-100;
        }
        if(items.length == 0){
            items = [0, 1, 2]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    <div style={{height:60, width:'100%', 'background-color': this.props.theme['view_group_card_item_background'], 'border-radius': '15px','padding':'10px 0px 10px 10px', 'display': 'flex', 'align-items':'center','justify-content':'center'}}>
                                        <div style={{'margin':'10px 20px 10px 0px'}}>
                                            <img src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }else{
            return(
                <div>
                    {items.map((item, index) => (
                        <div key={index}>
                            {this.render_detail_item(item['type'], item['data'])} 
                            <div style={{height:2}}/>
                        </div>
                    ))}
                </div>
            )
        }
    }

    render_item_images(object){
        var images_to_add = object['ipfs'].entered_image_objects
        if(images_to_add.length == 0) return;
        return(
            <div>
                {this.render_detail_item('9', {'images':images_to_add, 'pos':0})}
            </div>
        )
    }

    render_bid_in_auction_button(object){
        var my_account = this.props.app_state.user_account_id[object['e5']] == null ? 1 : this.props.app_state.user_account_id[object['e5']]

        var sale_type = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')

        if(sale_type == 1){
            return;
        }

        var bids = this.props.app_state.storefront_auction_bids[object['e5_id']]
        if(bids == null) return;

        const out_of_stock_items = this.props.app_state.contractor_availability_info[object['e5_id']]
        if(out_of_stock_items == null){
            return;
        }

        if(object['event'].returnValues.p5 != my_account.toString() && object['ipfs'].auction_expiry_time > Date.now()/1000 && this.is_object_still_keyword_valid(object)){
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2642j']/* 'Participate in the auction and cast your bid for an item.' */, 'title':this.props.app_state.loc['2642i']/* '🙋‍♂️ Bid for Item' */})}
                    <div style={{height:10}}/>
                    <div onClick={()=> this.props.open_participate_in_auction(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2642k']/* 'Bid' */, 'action':''},)}
                    </div>
                </div>
            )
        }
        
    }

    render_fulfil_bid_in_auction_button(object){
        var sale_type = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')

        if(sale_type == 1){
            return;
        }

        const my_winning_bids = this.get_my_winning_bids(object)
        if(my_winning_bids.length == 0) return

        if(object['ipfs'].auction_expiry_time < Date.now()/1000 && this.is_object_still_keyword_valid(object)){
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2642s']/* 'Youve won some of the auction items, so you should fulfil them through direct transfers.' */, 'title':this.props.app_state.loc['2642r']/* '💵 Fulfil Bids.' */})}
                    <div style={{height:5}}/>
                    {this.render_winning_item_variants(object, my_winning_bids)}
                    <div style={{height:5}}/>
                    <div onClick={()=> this.props.open_fulfil_my_winning_bids(object, my_winning_bids)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2642q']/* 'Fulfil Bid' */, 'action':''},)}
                    </div>
                </div>
            )
        }
    }

    get_my_winning_bids(object){
        const my_account = this.props.app_state.user_account_id[object['e5']] == null ? 1 : this.props.app_state.user_account_id[object['e5']]

        const bids = this.props.app_state.storefront_auction_bids[object['e5_id']]
        if(bids == null) return []

        const my_winning_bids = []

        object['ipfs'].variants.forEach(variant_object => {
            const variant_id = variant_object['variant_id']
            const valid_bids = bids.filter(function (bid) {
                return (bid['ipfs']['variant'] == variant_id)
            })

            const sorted_bids = this.sort_bids(valid_bids)
            if(sorted_bids.length > 0){
                const top_bid = sorted_bids[0]
                if(top_bid['event'].returnValues.p2/* user_acc_id */ == my_account){
                    my_winning_bids.push(top_bid)
                }
            }
            
        });

        return my_winning_bids
    }

    render_winning_item_variants(object, winning_bids){
        var composition_type = this.get_composition_type(object)
        var items = [].concat(this.get_my_variants(object['ipfs'].variants, winning_bids))

        return(
            <div style={{'margin':'0px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                            {this.render_item(item, composition_type)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    get_composition_type(object){
        var composition_type = object['ipfs'].composition_type == null ? this.props.app_state.loc['1114']/* 'items' */ : this.get_selected_item(object['ipfs'].composition_type, 'e')

        return composition_type
    }

    get_my_variants(variants, winning_bids){
        const variant_ids = []
        winning_bids.forEach(bid => {
            variant_ids.push(bid['ipfs']['variant'])
        });

        const valid_variants = variants.filter(function (variant) {
            return (variant_ids.includes(variant['variant_id']))
        })

        return valid_variants
    }

    get_storefront_details_data(object){
        var tags = object['ipfs'] == null ? ['Store'] : [].concat(object['ipfs'].entered_indexing_tags)
        var title = object['ipfs'] == null ? 'Store ID' : object['ipfs'].entered_title_text
        var age = object['event'] == null ? 0 : object['event'].returnValues.p7
        var time = object['event'] == null ? 0 : object['event'].returnValues.p6

        const is_socket_job = object['ipfs'].get_chain_or_indexer_job_object != null ? this.get_selected_item2(object['ipfs'].get_chain_or_indexer_job_object, 'e') == 1 : false

        const title_image = is_socket_job == true ? (this.props.app_state.nitro_album_art[object['event']['nitro_e5_id']] == null ? this.props.app_state.static_assets['empty_image'] : this.props.app_state.nitro_album_art[object['event']['nitro_e5_id']]) : this.props.app_state.e5s[object['e5']].e5_img

        const id_footer = object['ipfs'].get_object_delisted_setting_tags_option != null && this.get_selected_item2(object['ipfs'].get_object_delisted_setting_tags_option, 'e') == 1 ? this.props.app_state.loc['a2527cp']/* '🔗 delisted' */ : null

        return {
            'tags':{'active_tags':tags, 'index_option':'indexed', 'selected_tags':this.props.app_state.explore_section_tags,'when_tapped':'select_deselect_tag'},
            'id':{'title':'• '+number_with_commas(object['id']), 'details':title, 'size':'l', 'title_image':title_image, 'border_radius':'0%', 'text_image_border_radius':'6px', 'footer':id_footer },
            'age':{'style':'l', 'title':this.props.app_state.loc['2633']/* 'Block Number' */, 'subtitle':this.props.app_state.loc['2494']/* 'age' */, 'barwidth':this.get_number_width(age), 'number':`${number_with_commas(age)}`, 'barcolor':'', 'relativepower':`${this.get_time_difference(time)} `+this.props.app_state.loc['2495']/* ago */, 'number_when_tapped':`${new Date(time*1000).toLocaleDateString(undefined, { weekday: 'short' })} ${(new Date(time*1000).toLocaleString())}`}
        }
    }

    is_object_still_keyword_valid(object){
        let is_valid = true;
        if(this.props.does_entered_text_contain_reserved_keywords(object['ipfs'].markdown)){
            is_valid = false;
        }
        if(this.props.does_entered_text_contain_reserved_keywords(object['ipfs'].entered_title_text)){
            is_valid = false;
        }
        object['ipfs'].entered_indexing_tags.forEach(tag => {
            if(this.props.does_entered_text_contain_reserved_keywords(tag)){
                is_valid = false;
            }
        });
        object['ipfs'].entered_objects.forEach(object => {
            const type = object['type']
            if(type == '11'){
                const text = object['data']['caption']['text']
                if(this.props.does_entered_text_contain_reserved_keywords(text)){
                    is_valid = false;
                }
            }else{
                const text = object['data']['text']
                if(this.props.does_entered_text_contain_reserved_keywords(text)){
                    is_valid = false;
                }
            }
        });

        return is_valid
    }







    render_out_of_stock_switch(object){
        var my_account = this.props.app_state.user_account_id[object['e5']] == null ? 1 : this.props.app_state.user_account_id[object['e5']]
        if(object['event'].returnValues.p5 == my_account.toString()){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2642cp']/* 'Update Variant Availability.' */, 'details':this.props.app_state.loc['2642cq']/* 'You can update the availability status of the variants specified in your storefront item listing.' */, 'size':'l'})}
                    {this.props.app_state.contractor_availability_info[object['e5_id']] == null && (
                        <div>
                            <div style={{height:10}}/>
                            {this.render_small_skeleton_object()}
                        </div>
                    )}
                    {this.props.app_state.contractor_availability_info[object['e5_id']] != null && (
                        <div>
                            <div style={{height:10}}/>
                            <div onClick={()=>this.open_out_of_stock_switch_ui(object)}>
                                {this.render_detail_item('5', {'text':this.props.app_state.loc['2642cr']/* 'Update Availability' */, 'action':''})}
                            </div>
                        </div>
                    )}
                </div>
            )
        }
    }

    open_out_of_stock_switch_ui(object){
        this.props.show_dialog_bottomsheet({'object':object}, 'update_out_of_stock_switch_view')
    }





    

    render_storefront_traffic_metrics(object){
        if(this.props.app_state.storefront_traffic_data[object['id']] == null) return;
        const direct_purchases = this.props.app_state.storefront_traffic_data[object['id']]['direct_purchases'] || []
        const graphs_data = this.get_transaction_data_points_as_average(direct_purchases, 'p5')
        const dataPoints1 = graphs_data.dps
        const start_time1 = graphs_data.starting_time

        const orders = this.props.app_state.storefront_traffic_data[object['id']]['orders'] || []
        const graphs_data2 = this.get_transaction_data_points_as_average(orders, 'p6')
        const dataPoints2 = graphs_data2.dps
        const start_time2 = graphs_data2.starting_time

        const bids = this.props.app_state.storefront_traffic_data[object['id']]['bids'] || []
        const graphs_data3 = this.get_transaction_data_points_as_average(bids, 'p6')
        const dataPoints3 = graphs_data3.dps
        const start_time3 = graphs_data3.starting_time

        if(bids.length == 0 && orders.length == 0 && direct_purchases.length == 0) return;
        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2642cd']/* 'Storefront Traffic.' */, 'details':this.props.app_state.loc['2642ce']/* `The amount of direct purchases, orders and bids the storefront receives overtime.` */, 'size':'l'})}
                <div style={{height: 10}}/>

                {direct_purchases.length > 0 && (
                    <div>
                        {this.render_detail_item('4', {'text':this.props.app_state.loc['2642ch']/* 'Direct Purchases.'  */, 'textsize':'13px', 'font':this.props.app_state.font})}
                        {this.render_detail_item('6', {'dataPoints':dataPoints1, 'start_time':start_time1})}
                        <div style={{height: 15}}/>
                    </div>
                )}

                {orders.length > 0 && (
                    <div>
                        {this.render_detail_item('4', {'text':this.props.app_state.loc['2642ci']/* 'Completed Indexer Orders Events.'  */, 'textsize':'13px', 'font':this.props.app_state.font})}
                        {this.render_detail_item('6', {'dataPoints':dataPoints2, 'start_time':start_time2})}
                        <div style={{height: 15}}/>
                    </div>
                )}

                {bids.length > 0 && (
                    <div>
                        {this.render_detail_item('4', {'text':this.props.app_state.loc['2642cj']/* 'Bidding Events.'  */, 'textsize':'13px', 'font':this.props.app_state.font})}
                        {this.render_detail_item('6', {'dataPoints':dataPoints3, 'start_time':start_time3})}
                        <div style={{height: 15}}/>
                    </div>
                )}

                {this.render_detail_item('3', {'title':this.props.app_state.loc['2642cg']/* 'Y-Axis: ' */+this.props.app_state.loc['2642cf']/* Events Registered. */, 'details':this.props.app_state.loc['2275']/* 'X-Axis: Time' */, 'size':'s'})}
            </div>
        )
    }

    get_object_events(ipfs_objects){
        const events = []
        ipfs_objects.forEach(object => {
            events.push(object['event'])
        });
        return events
    }

    get_transaction_data_points_as_average(events, time_p){
        const return_data_object = {}

        events.forEach(event_item => {
            const event_time = event_item.returnValues[time_p]
            const pos = (Math.floor(event_time/(60*60*3)))*(60*60*3)
            if(return_data_object[pos] == null){
                return_data_object[pos] = []
            }
            return_data_object[pos].push(event_item)
        });

        return this.get_steaming_stats_data_points(return_data_object)
    }

    get_steaming_stats_data_points(memory_stats_data){
        var data = []
        var timestamp_datapoints = Object.keys(memory_stats_data)
        for(var i=0; i<timestamp_datapoints.length; i++){
            const focused_item = memory_stats_data[timestamp_datapoints[i]].length
            data.push(focused_item)

            if(i==timestamp_datapoints.length-1){
                var diff = Date.now()/1000 - timestamp_datapoints[i]
                for(var t=0; t<diff; t+=60*60*3){
                    if(data[data.length-1] == 0){
                        data.push(0)
                    }else{
                        data.push(data[data.length-1]*0.999)    
                    }
                }
            }
            else{
                var diff = timestamp_datapoints[i+1] - timestamp_datapoints[i]
                for(var t=0; t<diff; t+=60*60*3){
                    if(data[data.length-1] == 0){
                        data.push(0)
                    }else{
                        data.push(data[data.length-1]*0.999)    
                    }
                }
            }
        }

        const starting_time = timestamp_datapoints.length == 0 ? (1000*60*60*24) : timestamp_datapoints[0]*1000

        var xVal = 1, yVal = 0, original_y_val = 0;
        var dps = [];
        var largest = 0;
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;
        for(var i = 0; i < noOfDps; i++) {
            if(i < 100 && data.length > 200 && xVal < 100 && (factor * (xVal+1)) < data.length){
                var sum = 0
                var slice = data.slice(factor * xVal, factor * (xVal+1))
                for(var j = 0; j < slice.length; j++) {
                    sum += slice[j]
                }
                var result = sum / (slice.length)
                original_y_val = result;
                // yVal =  parseInt(bigInt(result).multiply(100).divide(largest))
                yVal = result
            }
            else{
                original_y_val = data[factor * xVal]
                // yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest))
                yVal = data[factor * xVal]
            }
            if((largest) < (yVal)){
                largest = (yVal)
            }
            var indicator = Math.round(yVal) +' '+ this.props.app_state.loc['665']/* 'transactions' */
            if(yVal != null && !isNaN(yVal)){
                if(i%(Math.round(noOfDps/3)) == 0 && i != 0 && yVal != 0){
                    dps.push({x: xVal,y: yVal, indexLabel:""+indicator});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            }
        }

        return { dps, starting_time }
    }








    render_variants_section(object){
        var he = this.props.height-45
        var composition_type = object['ipfs'].composition_type == null ? 'items' : this.get_selected_item(object['ipfs'].composition_type, 'e')

        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                    {this.render_storefront_variants_top_title(object)}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                    {this.render_storefront_item_variants(object, composition_type)}
                </div>
            </div>
        )
    }

    render_storefront_variants_top_title(object){
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2496']/* 'In ' */+object['id'], 'details':this.props.app_state.loc['2642cm']/* 'Storefront Variants.' */, 'size':'l'})} 
            </div>
        )
    }

    render_storefront_item_variants(object, composition_type){
        var middle = this.props.height-200;
        var size = this.props.size;
        if(size == 'm'){
            middle = this.props.height-100;
        }
        var items = [].concat(object['ipfs'].variants)
        return(
            <div style={{}}>
                <div style={{ 'padding': '0px 5px 0px 5px'}}>
                    {items.map((item, index) => (
                        <div style={{'padding': '2px 5px 2px 5px'}}>
                            <div key={index}>
                                {this.render_variant_item(item, composition_type, object)}
                            </div>
                        </div> 
                    ))}
                </div>
            </div>
        )
    }

    render_variant_item(variant_in_store, composition_type, object){
        const out_of_stock_items = this.props.app_state.contractor_availability_info[object['e5_id']]
        const alpha = out_of_stock_items == null || out_of_stock_items.includes(variant_in_store['variant_id']) ? 0.4 : 1.0;
        if(variant_in_store['image_data']['data'] != null && variant_in_store['image_data']['data']['images'] != null && variant_in_store['image_data']['data']['images'].length > 0){
            const images = variant_in_store['image_data']['data']['images']
            var image = images[0];
            return(
                <div style={{opacity: alpha}} onClick={() => this.when_variant_item_clicked(variant_in_store, object)}>
                    {this.render_detail_item('8',{'title':this.format_account_balance_figure(variant_in_store['available_unit_count'])+' '+composition_type, 'details':this.truncate(variant_in_store['variant_description'], 195),'size':'l', 'image':image, 'border_radius':'9px', 'image_width':'auto'})}
                    {/* <div style={{height:3}}/>
                    {this.render_detail_item('9', {'images':images, 'pos':0, 'height':37})} */}
                </div>
            )
        }else{
            var image = this.props.app_state.static_assets['empty_image']
            return(
                <div style={{opacity: alpha}} onClick={() => this.when_variant_item_clicked(variant_in_store, object)}>
                    {this.render_detail_item('8',{'title':this.format_account_balance_figure(variant_in_store['available_unit_count'])+' '+composition_type, 'details':this.truncate(variant_in_store['variant_description'], 195),'size':'l', 'image':image, 'border_radius':'9px', 'image_width':'auto'})}
                </div>
            )
        }
    }

    when_variant_item_clicked(variant, object){
        var item_in_stock = object['ipfs'].get_storefront_item_in_stock_option == null ? 1/* 'in-stock' */ : this.get_selected_item2(object['ipfs'].get_storefront_item_in_stock_option, 'e')

        var sale_type = object['ipfs'].get_option_storefront_type_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_option_storefront_type_object, 'e')

        var bags_enabled = object['ipfs'].get_purchase_through_bags_tags_object == null ? 1 : this.get_selected_item2(object['ipfs'].get_purchase_through_bags_tags_object, 'e')

        if(sale_type == 2){
            return;
        }

        const out_of_stock_items = this.props.app_state.contractor_availability_info[object['e5_id']]
        if(out_of_stock_items == null || out_of_stock_items.includes(variant['variant_id'])){
            this.props.notify(this.props.app_state.loc['2642co']/* 'That variant is not available for your bag.' */, 3000);
            return;
        }
        
        if(item_in_stock == 1/* 'in-stock' */ && bags_enabled == 1){
            this.props.open_add_to_bag(object, variant)
        }else{
            this.props.notify(this.props.app_state.loc['2642co']/* 'That variant is not available for your bag.' */, 3000);
        }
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









    render_storefront_auction_bids(object){
        var he = this.props.height-45
        var composition_type = object['ipfs'].composition_type == null ? 'items' : this.get_selected_item(object['ipfs'].composition_type, 'e')

        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                    {this.render_auction_biddings_top_title(object)}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                    {this.render_bidding_item_variants(object, composition_type)}
                    <div style={{height: 10}}/>
                    {this.render_bids(object)}
                </div>
            </div>
        )
    }

    render_bidding_item_variants(object, composition_type){
        var items = [].concat(object['ipfs'].variants)
        return(
            <div style={{'margin':'0px 0px 0px 0px','padding': '0px 0px 0px 7px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={() => this.when_variant_clicked(item)}>
                            {this.render_item(item, composition_type)}
                            {this.render_line_if_selected2(item, index)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    render_line_if_selected2(item, index){
        if(this.state.selected_variant == item['variant_id'] || index == 0){
            return (
                <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '3px 5px 0px 5px'}}/>
            )
        }
    }

    when_variant_clicked(item){
        this.setState({selected_variant: item['variant_id']})
    }

    render_auction_biddings_top_title(object){
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2496']/* 'In ' */+object['id'], 'details':this.props.app_state.loc['2642m']/* 'Auction Bids' */, 'size':'l'})} 
            </div>
        )
    }

    render_bids(object){
        var middle = this.props.height-200;
        var size = this.props.size;
        if(size == 'm'){
            middle = this.props.height-100;
        }
        var items = this.sort_bids(this.get_bids(object))

        if(items.length == 0){
            items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.props.app_state.storefront_auction_bids[object['e5_id']] == null ? this.render_small_skeleton_object() : this.render_small_empty_object()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }else{
            return(
                <div style={{}}>
                    <ul style={{ 'padding': '0px 5px 0px 5px'}}>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    {this.render_bid_item(item, object, index)}
                                </div>
                            </li> 
                        ))}
                    </ul>
                </div>
            )
        }
    }

    render_small_empty_object(){
        return(
            <div style={{height:60, width:'100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px','padding':'10px 0px 10px 10px', 'display': 'flex', 'align-items':'center','justify-content':'center'}}>
                <div style={{'margin':'10px 20px 10px 0px'}}>
                    <img alt="" src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
                </div>
            </div>
        );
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

    get_bids(object){
        var items = this.props.app_state.storefront_auction_bids[object['e5_id']]
        if(items == null) return []
        return this.filter_bids(items, object)
    }

    filter_bids(items, object){
        var selected_variant = this.state.selected_variant
        if(selected_variant == null){
            selected_variant = object['ipfs'].variants[0]['variant_id']
        }
        var selected_items = items.filter(function (bid) {
            return (bid['ipfs']['variant'] == selected_variant)
        })
        return selected_items
    }

    sort_bids(items){
        return this.sort_bids_by_descending(items)
    }

    sort_bids_by_descending(array) {
        return array.sort((a, b) => {
            if (a['ipfs']['payment_data'][0]['amount'] < b['ipfs']['payment_data'][0]['amount']) {
                return 1;
            }
            if (a['ipfs']['payment_data'][0]['amount'] > b['ipfs']['payment_data'][0]['amount']) {
                return -1;
            }
            return 0;
        });
    }

    render_bid_item(item, object, index){
        var first_token_amount_data = item['ipfs']['bid_data'][0]
        var amount_info = this.format_account_balance_figure(first_token_amount_data['amount'])+' '+this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[first_token_amount_data['id']]
        return(
            <div onClick={()=> this.when_bid_clicked(item, object, index)}>
                {this.render_detail_item('3', {'size':'l', 'title':this.get_senders_name(item['event'].returnValues.p2/* sender_acc_id */, object)+' • '+amount_info, 'details':''+(new Date(item['event'].returnValues.p6/* timestamp */*1000)) })}
            </div>
        )
    }

    when_bid_clicked(item, object, index){
        this.props.show_dialog_bottomsheet({'item':item, 'object':object, 'index':index}, 'view_bid_item')
    }









    render_direct_purchases(object){
        var he = this.props.height-45
        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                    {this.render_purchases_top_title(object)}
                    <div style={{margin:'5px 10px 0px 10px'}}>
                        <TextInput font={this.props.app_state.font} height={20} placeholder={this.props.app_state.loc['2642dr']/* 'Account or Purcahse Id...' */} when_text_input_field_changed={this.when_purchase_search_text_input_field_changed.bind(this)} text={this.state.purchase_search_text} theme={this.props.theme}/>
                    </div>
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                    {this.render_purchases(object)}
                </div>
            </div>
        )
    }

    when_purchase_search_text_input_field_changed(text){
        this.setState({purchase_search_text: text})
    }

    render_purchases_top_title(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2496']/* 'In ' */+object['id'], 'details':this.props.app_state.loc['2634']/* 'Direct Purchases' */, 'size':'l'})} 
            </div>
        )
    }

    render_purchases(object){
        var middle = this.props.height-200;
        var size = this.props.size;
        if(size == 'm'){
            middle = this.props.height-100;
        }
        var items = this.get_purchases(object)

        var sender_type = 'storefront_owner'
        var fulfilment_accounts = object['ipfs'].fulfilment_accounts==null?[]:object['ipfs'].fulfilment_accounts
        if(this.props.app_state.user_account_id[object['e5']] != object['event'].returnValues.p5 && !fulfilment_accounts.includes(this.props.app_state.user_account_id[object['e5']])){
            //if user is not owner of storefront and wasnt included in the fulfilment account array
            items = this.filter_for_senders_orders(object)
            sender_type = 'storefront_client'
        }
        // sender_type = 'storefront_owner'
        if(items == null) items = [];
        if(items.length == 0){
            items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.props.app_state.direct_purchases[object['id']] == null ? this.render_small_skeleton_object() : this.render_small_empty_object()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }else{
            return(
                <div style={{'display': 'flex', 'flex-direction': 'column-reverse'}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    {this.render_full_or_compressed_object(item, sender_type, index, object)}
                                </div>
                            </li> 
                        ))}
                    </ul>
                </div>
            )
        }
    }

    get_purchases(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        return this.filter_using_bottom_tags(this.props.app_state.direct_purchases[object['id']], object).filter((purchase) => {
            return (
                this.state.purchase_search_text == '' || 
                purchase['purchase_identifier'].startsWith(this.state.purchase_search_text) || 
                purchase['sender_account'] == this.state.purchase_search_text
            )
        })
    }

    filter_for_senders_orders(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        var purchases = this.props.app_state.direct_purchases[object['id']] == null ? [] : this.props.app_state.direct_purchases[object['id']]
        var filtered_purchases = purchases.filter((purchase) => {
            return (purchase['sender_account'] == this.props.app_state.user_account_id[object['e5']])
        })
        // for(var i=0; i<purchases.length; i++){
        //     if(purchases[i]['sender_account'] == this.props.app_state.user_account_id[object['e5']]){
        //         filtered_purchases.push(purchases[i])
        //     }
        // }
        // console.log('direct_purchase', 'filtered_purchases', filtered_purchases)
        return this.filter_using_bottom_tags(filtered_purchases, object)
    }

    filter_using_bottom_tags(filtered_purchases, object){
        var selected_item = this.get_selected_item(this.state.navigate_view_storefront_list_detail_tags_object, this.props.app_state.loc['2603']/* 'direct-purchases' */)
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        if(filtered_purchases == null) return []

        const fulfilment_data = this.props.app_state.direct_purchase_fulfilments[object['id']] == null ? [] : this.props.app_state.direct_purchase_fulfilments[object['id']]

        if(selected_item == this.props.app_state.loc['2695g']/* 'all' */){
            return filtered_purchases
        }
        else if(selected_item == this.props.app_state.loc['2604']/* 'unfulfilled' */){
            return filtered_purchases.filter((item) => {
                return fulfilment_data[item['signature_data']] == null
            })
            // var unfulfilled_items = []
            // filtered_purchases.forEach(item => {
            //     var signature = fulfilment_data[item['signature_data']]
            //     if(signature == null){
            //         //item is unfulfilled
            //         unfulfilled_items.push(item)
            //     }
            // });
            // return unfulfilled_items
        }
        else if(selected_item == this.props.app_state.loc['2605']/* 'fulfilled' */){
            return filtered_purchases.filter((item) => {
                return fulfilment_data[item['signature_data']] != null
            })
            // var fulfilled_items = []
            // filtered_purchases.forEach(item => {
            //     var signature = fulfilment_data[item['signature_data']]
            //     if(signature != null){
            //         //item is unfulfilled
            //         fulfilled_items.push(item)
            //     }
            // });
            // return fulfilled_items
        }
    }


    render_full_or_compressed_object(item, sender_type, index, object){
        if(this.state.selected_purchase_item == index){
            return this.render_visible_purchase_item(item, sender_type, index, object)
        }else{
            return this.render_compressed_purchase_item(item, sender_type, index, object)
        }
    }

    render_compressed_purchase_item(item, sender_type, index, object){
        var emoji = ''
        if(item['indexer_order'] != true){
            var signature = this.props.app_state.direct_purchase_fulfilments[object['id']]
            emoji = (signature == null || signature[item['signature_data']] == null) ? '⏳ ' : '🏁 '
        } else {
            emoji = this.has_this_order_been_fulfilled(item, object) == true ? '🏁 ' :'⏳ '
        }
        return(
            <div onClick={()=> this.when_item_clicked_2(item, sender_type, object)}>
                {this.render_detail_item('3', {'size':'l', 'title':emoji+this.get_senders_name(item['sender_account'], object)+' • '+(new Date(item['time']*1000).toLocaleString())+' • '+this.get_time_diff((Date.now()/1000) - item['time']), 'details':this.get_variant_from_id(item['variant_id'], object)['variant_description']+' • '+number_with_commas(item['purchase_unit_count'])+' '+this.get_composition_type(object)+' • '+item['custom_specifications'], 'footer':number_with_commas(item['purchase_identifier']) })}
            </div>
        )
    }

    when_item_clicked(index){
        if(this.state.selected_purchase_item == index){
            this.setState({selected_purchase_item: -1})
        }else{
            this.setState({selected_purchase_item: index})
        }
    }

    when_item_clicked_2(item, sender_type, object){
        this.props.show_dialog_bottomsheet({'item':item, 'sender_type':sender_type, 'object':object}, 'view_item_purchase')
        this.props.get_storefront_order_status(item, object)
    }


    render_visible_purchase_item(item, sender_type, index, object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        return(
            <div>
                <div onClick={()=> this.when_item_clicked(index)}>
                    {this.render_detail_item('3', {'size':'s', 'title':this.props.app_state.loc['1948']/* 'Shipping Details' */, 'details':item['shipping_detail']})}
                    <div style={{height:3}}/>
                    {this.render_detail_item('3', {'size':'s', 'title':this.props.app_state.loc['1958']/* 'Variant ID: ' */+item['variant_id'], 'details':this.get_variant_from_id(item['variant_id'], object)['variant_description'] })}
                    <div style={{height:3}}/>
                    {this.render_detail_item('3', {'size':'s', 'title':this.props.app_state.loc['1114c']/* 'custom_specifications ' */, 'details':item['custom_specifications']})}
                    <div style={{height:3}}/>
                    {this.render_detail_item('3', {'size':'s', 'title':this.props.app_state.loc['1063']/* 'Quantity: ' */+this.format_account_balance_figure(item['purchase_unit_count']), 'details':this.props.app_state.loc['1064']/* 'Sender Account ID: ' */+item['sender_account'] })}
                    <div style={{height:3}}/>
                    {this.render_purchase_options_if_any(item)}
                    {this.render_fulfilment_signature_if_any(item, object)}
                    <div style={{height:5}}/>
                </div>
                {this.render_clear_purchase_button(item, object, sender_type)}
                
                <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
            </div>
        )
        
    }

    render_purchase_options_if_any(item){
        var items = item['options']
        if(items == null || items.length == 0) return;
        var storefront_options = item['storefront_options']
        if(storefront_options == null || storefront_options.length == 0) return;
        return(
                <div>
                    {items.map((item, index) => (
                        <div style={{'padding': '0px 0px 0px 0px'}}>
                            {/* {this.render_detail_item('3', {'title':storefront_options[index]['title'], 'details':storefront_options[index]['details'], 'size':'l'})}
                            <div style={{height:3}}/> */}
                            <Tags font={this.props.app_state.font} page_tags_object={item} tag_size={'l'} when_tags_updated={this.when_purchase_option_tag_selected.bind(this)} theme={this.props.theme} locked={true}/>
                            <div style={{height:3}}/>
                        </div>
                    ))}
                </div>
            )
    }

    when_purchase_option_tag_selected(tag_item){
        //do nothing
    }

    render_clear_purchase_button(item, object, sender_type){
        var signature = this.props.app_state.direct_purchase_fulfilments[object['id']]
        if(signature == null || signature[item['signature_data']] == null){
            return(
                <div>
                    <div style={{'padding': '1px'}} onClick={() => this.props.open_clear_purchase(item, sender_type, object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2638']/* 'Clear Purchase' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    get_variant_from_id(variant_id, object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]

        for(var i=0; i<object['ipfs'].variants.length; i++){
            if(object['ipfs'].variants[i]['variant_id'] == variant_id){
                return object['ipfs'].variants[i]
            }
        }
    }

    render_fulfilment_signature_if_any(item, object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        var signature = this.props.app_state.direct_purchase_fulfilments[object['id']]
        if(signature != null && signature[item['signature_data']] != null){
            signature = signature[item['signature_data']]
            return(
                <div>
                    {this.render_detail_item('3', {'size':'s', 'title':this.props.app_state.loc['2639']/* 'Fulfilment Signature: ' */, 'details':start_and_end(signature['signature']) })}
                    <div style={{height:3}}/>
                    {this.render_detail_item('3', {'size':'s', 'title':this.props.app_state.loc['2640']/* 'Signature Data: ' */, 'details':start_and_end(signature['signature_data']) })}
                    <div style={{height:3}}/>
                    {this.render_detail_item('3', {'size':'s', 'title':this.props.app_state.loc['2641']/* 'Signature Address: ' */, 'details':start_and_end(signature['sender_address']) })}
                </div>
            )
        }
    }









    
    render_storefront_purchase_accessibles(object){
        var he = this.props.height-45
        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                    {this.render_purchase_accessibles_top_title(object)}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                    {this.render_purchase_accessibles(object)}
                </div>
            </div>
        )
    }

    render_purchase_accessibles_top_title(object){
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2496']/* 'In ' */+object['id'], 'details':this.props.app_state.loc['2642ck']/* 'Purchase Accessibles.' */, 'size':'l'})} 
            </div>
        )
    }

    render_purchase_accessibles(object){
        var middle = this.props.height-200;
        var size = this.props.size;
        if(size == 'm'){
            middle = this.props.height-100;
        }
        var items = this.get_purchase_accessibles(object)
        if(items == null) items = [];
        if(items.length == 0){
            items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.props.app_state.purchase_accessible_objects[object['id']]== null ? this.render_small_skeleton_object() : this.render_small_empty_object()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }else{
            return(
                <div style={{'display': 'flex', 'flex-direction': 'column-reverse'}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index} onClick={() => this.when_purchase_accessible_item_clicked(item, index, object)}>
                                    {this.render_uploaded_file2(item, index)}
                                </div>
                            </li> 
                        ))}
                    </ul>
                </div>
            )
        }
    }

    get_purchase_accessibles(object){
        return this.props.app_state.purchase_accessible_objects[object['id']] || []
    }

    render_uploaded_file2(item, index){
        var ecid_obj = this.get_cid_split(item)
        if(this.props.app_state.uploaded_data[ecid_obj['filetype']] == null) return
        var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
        const minified = false;
        
        if(data != null){
            if(data['type'] == 'image'){
                var img = data['data']
                var formatted_size = this.format_data_size(data['size'])
                var fs = formatted_size['size']+' '+formatted_size['unit']
                var details = data['type']+' • '+fs+' • '+this.get_time_difference(data['id']/1000)+this.props.app_state.loc['1593bx']/* ' ago.' */
                var title = data['name']
                var size = 'l'
                if(minified == true){
                    details = fs
                    title = start_and_end(title)
                    size = 's'
                }
                return(
                    <div>
                        {this.render_detail_item('8', {'details':details,'title':title, 'size':size, 'image':img, 'border_radius':'15%'})}
                    </div>
                )
            }
            else if(data['type'] == 'audio'){
                var formatted_size = this.format_data_size(data['size'])
                var fs = formatted_size['size']+' '+formatted_size['unit']
                var details = data['type']+' • '+fs+' • '+this.get_time_difference(data['id']/1000)+this.props.app_state.loc['1593bx']/* ' ago.' */;
                var title = data['name']
                var size = 'l'
                var thumbnail = data['thumbnail'] == '' ? this.props.app_state.static_assets['music_label'] : data['thumbnail']
                 if(minified == true){
                    details = fs
                    title = start_and_end(title)
                    size = 's'
                }
                return(
                    <div>
                        {this.render_detail_item('8', {'details':details,'title':title, 'size':size, 'image':thumbnail, 'border_radius':'15%'})}
                    </div>
                )
            }
            else if(data['type'] == 'video'){
                var video = data['data']
                var font_size = ['15px', '12px', 19];
                var formatted_size = this.format_data_size(data['size'])
                var fs = formatted_size['size']+' '+formatted_size['unit']
                var details = data['type']+' • '+fs+' • '+this.get_time_difference(data['id']/1000)+this.props.app_state.loc['1593bx']/* ' ago.' */
                var title = data['name']
                var video_height = "50"
                if(minified == true){
                    details = fs
                    title = start_and_end(title)
                    font_size = ['12px', '10px', 16];
                    video_height = "40"
                }

                if(this.props.app_state.video_thumbnails[ecid_obj['full']] != null){
                    var thumbnail = this.props.app_state.video_thumbnails[ecid_obj['full']]
                    return(
                        <div>
                            {this.render_detail_item('8', {'title':title,'details':details, 'size':size, 'image':thumbnail, 'border_radius':'15%', 'image_width':'auto'})}
                        </div>
                    )
                }else{
                    var thumbnail = this.props.app_state.static_assets['video_label']
                    return(
                        <div>
                            {this.render_detail_item('8', {'title':title,'details':details, 'size':size, 'image':thumbnail, 'border_radius':'15%', 'image_width':'auto'})}
                        </div>
                    )
                }
            }
            else if(data['type'] == 'pdf'){
                var formatted_size = this.format_data_size(data['size'])
                var fs = formatted_size['size']+' '+formatted_size['unit']
                var details = data['type']+' • '+fs+' • '+this.get_time_difference(data['id']/1000)+this.props.app_state.loc['1593bx']/* ' ago.' */;
                var title = data['name']
                var size = 'l'
                var thumbnail = data['thumbnail']
                 if(minified == true){
                    details = fs
                    title = start_and_end(title)
                    size = 's'
                }
                return(
                    <div>
                        {this.render_detail_item('8', {'details':details,'title':title, 'size':size, 'image':thumbnail, 'border_radius':'15%'})}
                    </div>
                )
            }
            else if(data['type'] == 'zip'){
                var formatted_size = this.format_data_size(data['size'])
                var fs = formatted_size['size']+' '+formatted_size['unit']
                var details = data['type']+' • '+fs+' • '+this.get_time_difference(data['id']/1000)+this.props.app_state.loc['1593bx']/* ' ago.' */;
                var title = data['name']
                var size = 'l'
                var thumbnail = this.props.app_state.static_assets['zip_file']
                if(minified == true){
                    details = fs
                    title = start_and_end(title)
                    size = 's'
                }
                return(
                    <div>
                        {this.render_detail_item('8', {'details':details,'title':title, 'size':size, 'image':thumbnail, 'border_radius':'15%'})}
                    </div>
                )
            }
            else if(data['type'] == 'lyric'){
                var formatted_size = this.format_data_size(data['size'])
                var fs = formatted_size['size']+' '+formatted_size['unit']
                var details = data['type']+' • '+fs+' • '+this.get_time_difference(data['id']/1000)+this.props.app_state.loc['1593bx']/* ' ago.' */;
                var title = data['name']
                var size = 'l'
                var thumbnail = this.props.app_state.static_assets['lyric_icon']
                if(minified == true){
                    details = fs
                    title = start_and_end(title)
                    size = 's'
                }
                return(
                    <div>
                        {this.render_detail_item('8', {'details':details,'title':title, 'size':size, 'image':thumbnail, 'border_radius':'15%'})}
                    </div>
                )
            }
            else if(data['type'] == 'subtitle'){
                var formatted_size = this.format_data_size(data['size'])
                var fs = formatted_size['size']+' '+formatted_size['unit']
                var details = data['type']+' • '+fs+' • '+this.get_time_difference(data['id']/1000)+this.props.app_state.loc['1593bx']/* ' ago.' */;
                var title = data['name']
                var size = 'l'
                var thumbnail = this.props.app_state.static_assets['subtitle_icon']
                if(minified == true){
                    details = fs
                    title = start_and_end(title)
                    size = 's'
                }
                return(
                    <div>
                        {this.render_detail_item('8', {'details':details,'title':title, 'size':size, 'image':thumbnail, 'border_radius':'15%'})}
                    </div>
                )
            }
        }
    }

    when_purchase_accessible_item_clicked(item, index, object){
        var ecid_obj = this.get_cid_split(item)
        if(this.props.app_state.uploaded_data[ecid_obj['filetype']] == null) return
        var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
        if(data == null) return;

        if(data['type'] == 'pdf'){
            this.props.when_pdf_file_opened(item)
        }
        else if(data['type'] == 'zip'){
            this.props.when_zip_file_opened(item)
        }
    }











    render_storefront_orders(object){
        var he = this.props.height-45
        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                    {this.render_orders_top_title(object)}
                    <div style={{margin:'5px 10px 0px 10px'}}>
                        <TextInput font={this.props.app_state.font} height={20} placeholder={this.props.app_state.loc['2642dq']/* 'Account or Order Id...' */} when_text_input_field_changed={this.when_order_search_text_input_field_changed.bind(this)} text={this.state.order_search_text} theme={this.props.theme}/>
                    </div>
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                    {this.render_orders(object)}
                </div>
            </div>
        )
    }

    when_order_search_text_input_field_changed(text){
        this.setState({order_search_text: text})
    }

    render_orders_top_title(object){
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2496']/* 'In ' */+object['id'], 'details':this.props.app_state.loc['2642bs']/* 'Indexer Orders.' */, 'size':'l'})} 
            </div>
        )
    }

    render_orders(object){
        var middle = this.props.height-200;
        var size = this.props.size;
        if(size == 'm'){
            middle = this.props.height-100;
        }
        var items = this.get_orders(object)

        var sender_type = 'storefront_owner'
        var fulfilment_accounts = object['ipfs'].fulfilment_accounts==null?[]:object['ipfs'].fulfilment_accounts
        if(this.props.app_state.user_account_id[object['e5']] != object['event'].returnValues.p5 && !fulfilment_accounts.includes(this.props.app_state.user_account_id[object['e5']])){
            //if user is not owner of storefront and wasnt included in the fulfilment account array
            items = this.filter_for_senders_indexer_orders(object)
            sender_type = 'storefront_client'
        }
        // sender_type = 'storefront_owner'
        if(items == null) items = [];
        if(items.length == 0){
            items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.props.app_state.direct_orders[object['e5_id']]== null ? this.render_small_skeleton_object() : this.render_small_empty_object()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }else{
            return(
                <div style={{'display': 'flex', 'flex-direction': 'column-reverse'}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    {this.render_full_or_compressed_object(item, sender_type, index, object)}
                                </div>
                            </li> 
                        ))}
                    </ul>
                </div>
            )
        }
    }

    filter_for_senders_indexer_orders(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        var purchases = this.props.app_state.direct_orders[object['e5_id']] == null ? [] : this.props.app_state.direct_orders[object['e5_id']]
        var filtered_purchases = []
        for(var i=0; i<purchases.length; i++){
            if(purchases[i]['sender_account'] == this.props.app_state.user_account_id[object['e5']]){
                filtered_purchases.push(purchases[i])
            }
        }
        return this.filter_orders_using_bottom_tags(filtered_purchases, object).filter((order) => {
            return (
                this.state.order_search_text == '' || 
                order['purchase_identifier'].startsWith(this.state.order_search_text) || 
                order['sender_account'] == this.state.order_search_text
            )
        })
    }

    get_orders(object){
        return this.filter_orders_using_bottom_tags(this.props.app_state.direct_orders[object['e5_id']], object)
    }

    filter_orders_using_bottom_tags(filtered_purchases, object){
        var selected_item = this.get_selected_item(this.state.navigate_view_storefront_list_detail_tags_object, this.props.app_state.loc['2642br']/* 'indexer-orders' */)
        if(filtered_purchases == null) return []

        if(selected_item == this.props.app_state.loc['2695g']/* 'all' */){
            return filtered_purchases
        }
        else if(selected_item == this.props.app_state.loc['2604']/* 'unfulfilled' */){
            return filtered_purchases.filter((item) => {
                return this.has_this_order_been_fulfilled(item, object) == false
            })
            // const unfulfilled_items = []
            // filtered_purchases.forEach(item => {
            //     if(this.has_this_order_been_fulfilled(item, object) == false){
            //         //item is unfulfilled
            //         unfulfilled_items.push(item)
            //     }
            // });
            // return unfulfilled_items
        }
        else if(selected_item == this.props.app_state.loc['2605']/* 'fulfilled' */){
            return filtered_purchases.filter((item) => {
                return this.has_this_order_been_fulfilled(item, object) == true
            })
            // const fulfilled_items = []
            // filtered_purchases.forEach(item => {
            //     if(this.has_this_order_been_fulfilled(item, object)){
            //         fulfilled_items.push(item)
            //     }
            // });
            // return fulfilled_items
        }
    }

    has_this_order_been_fulfilled(item, object){
        const direct_order_fulfilment_items = []
        const fulfilments = this.props.app_state.direct_order_fulfilments[object['id']] || []
        fulfilments.forEach(event_item => {
            direct_order_fulfilment_items.push(event_item.returnValues.p4)
        });
        return direct_order_fulfilment_items.includes(item['purchase_identifier']) == true;
    }











    render_storefront_authors_catalogue(object){
        var he = this.props.height-45
        return(
            <div>
                <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                    <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                        <div style={{padding:'5px 5px 5px 5px'}}>
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['2695f']/* 'Catalogue.' */, 'details':this.props.app_state.loc['2695e']/* 'Storefronts by ' */+this.get_senders_name(object['event'].returnValues.p5, object), 'size':'l'})}
                        </div>
                        <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                        <div style={{padding:'5px 10px 5px 10px'}}>
                            {this.render_author_catalogue_items(object)}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    render_author_catalogue_items(object){
        var items = [].concat(this.get_authors_catalogue(object))

        var middle = this.props.height
        var size = this.props.size;
        if(size == 'l'){
            middle = this.props.height-80;
        }
        if(items.length == 0){
            items = ['0','1'];
            return ( 
                <div style={{overflow: 'auto'}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        {items.map((item, index) => (
                            <div>
                                {this.is_loading_object_data() == true ? this.render_skeleton_object() :  this.render_empty_object()}
                                <div style={{height: 4}}/>
                            </div>
                        ))}
                    </ul>
                </div>
            );
        }else{
            return ( 
                <div style={{overflow: 'auto'}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px', 'list-style': 'none'}}>
                            <AnimatePresence initial={true}>
                            {items.map((item, index) => (
                                <motion.li key={item['e5_id']} initial={{ opacity: 0, scale:0.95 }} animate={{ opacity: 1, scale:1 }} exit={{ opacity: 0, scale:0.95 }} transition={{ duration: 0.3 }}
                                style={{'padding': '0px'}}>
                                    {this.render_storefront_object(item, index)}
                                    <div style={{height: 4}}/>
                                </motion.li>
                            ))}
                            </AnimatePresence>
                        </ul>
                </div>
            );
        }
    }

    is_loading_object_data(){
        return this.props.app_state.is_fetching_objects[this.props.app_state.loc['1215']/* 'storefront' */] == true;
    }

    render_skeleton_object(){
        const styles = {
            container: {
                position: 'relative',
                width: '100%',
                height: 160,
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
                height: 60,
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

    render_empty_object(){
        var background_color = this.props.theme['card_background_color']
        return(
            <div style={{height:120, width:'100%', 'background-color': background_color, 'border-radius': '15px','padding':'10px 0px 0px 10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                <div style={{'margin':'10px 20px 0px 0px'}}>
                    <img alt="" src={this.props.app_state.theme['letter']} style={{height:45 ,width:'auto'}} />
                    <p style={{'display': 'flex', 'align-items':'center','justify-content':'center', 'padding':'5px 0px 0px 7px', 'color': 'gray'}}></p>
                </div>
            </div>
        );
    }

    render_storefront_object(object, index){
        var background_color = this.props.theme['card_background_color']
        if(this.is_object_sender_blocked(object) || !this.is_item_listed(object) || this.is_object_blocked_for_sender(object)){
            return;
        }
        var image = object['ipfs'].storefront_item_art == null ? this.props.app_state.static_assets['empty_image']: object['ipfs'].storefront_item_art
        var title = object['ipfs'] == null ? 'Storefront ID' : object['ipfs'].entered_title_text
        title = this.truncate(title, 35)
        var sender = this.get_senders_name2(object['event'].returnValues.p5, object);
        
        var variants_available = this.props.app_state.loc['2509j']/* $ variants available. */.replace('$', object['ipfs'].variants.length)
        var e5_img = this.props.app_state.e5s[object['e5']].e5_img
        return(
            <div style={{height:'auto', width:'100%', 'background-color': background_color, 'border-radius': '11px','padding':'9px 5px 9px 10px'}}>
                <div style={{'display': 'flex','flex-direction': 'row','padding': '0px 5px 0px 5px', width: '99%'}}>
                    <div style={{'padding':'1px 0px 0px 0px'}}>
                        <img src={this.get_image_from_file(image)} alt="" style={{height:90 ,width:90, 'border-radius': '7px', 'background-image':this.props.app_state.static_assets['empty_image'], 'max-width':170}} onClick={() => this.when_catalogue_item_clicked(index, object)}/>
                    </div>
                    <div style={{'margin':'0px 0px 0px 10px', width: '99%'}} onClick={() => this.when_catalogue_item_clicked(index, object)}>
                        <div style={{height: 3}}/>

                        <p style={{'font-size': '14px','color': this.props.theme['primary_text_color'],'margin': '1px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', height:'auto', 'word-wrap': 'normal'}}>{title}</p>
                        <div style={{height: 3}}/>

                        <div style={{'display': 'flex','flex-direction': 'row','padding': '0px 0px 0px 0px', width: '99%'}}>
                            <div style={{'display': 'flex','flex-direction': 'row', 'padding':'1.5px 0px 0px 0px'}}>
                                <img src={e5_img} alt={object['e5']} style={{height:15,width:15}}/>
                                <div style={{width:2}}/>
                            </div>
                            <p style={{'font-size': '11px','color': this.props.theme['secondary_text_color'],'margin': '1px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', height:'auto', 'word-wrap': 'normal'}}>{object['id']+sender}</p>
                        </div>
                        
                        <div style={{height: 3}}/>

                        <p style={{'font-size': '11px','color': this.props.theme['secondary_text_color'],'margin': '1px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', height:'auto', 'word-wrap': 'normal'}}>{variants_available}</p>
                        <div style={{height: 3}}/>

                        {this.render_storefront_price_data(object)}
                    </div>
                </div>
            </div>
        )
    }

    is_object_sender_blocked(object){
        var blocked_account_obj = this.get_all_sorted_objects(this.props.app_state.blocked_accounts)
        var blocked_accounts = []
        blocked_account_obj.forEach(account => {
            if(!blocked_accounts.includes(account['id'])){
                blocked_accounts.push(account['id'])
            }
        });

        if(blocked_accounts.includes(object['author'])){
            return true
        }
        return false
    }

    is_object_blocked_for_sender(object){
        var is_object_blocked_for_sender = false;
        if(this.props.app_state.posts_blocked_by_my_following.includes(object['e5_id'])){
            is_object_blocked_for_sender = true
        }
        var author = object['author']
        var myid = this.props.app_state.user_account_id[object['e5']]
        if(myid == null) myid = 1
        if(author == myid){
            is_object_blocked_for_sender = false
        }


        return is_object_blocked_for_sender
    }

    is_item_listed(object){
        if(object['ipfs'].get_storefront_item_listing_option == null) return true

        var selected_option = this.get_selected_item2(object['ipfs'].get_storefront_item_listing_option, 'e')
        var myid = this.props.app_state.user_account_id[object['e5']]
        if(myid == null) myid = 1
        if(selected_option == 2 && object['event'].returnValues.p5 != myid){
            return false
        }
        return true
    }

    get_senders_name2(sender, object){
        if(sender == this.props.app_state.user_account_id[object['e5']]){
            return ' • '+this.props.app_state.loc['1694']/* 'You' */
        }else{
            var alias = (this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender] == null ? '' : ' • '+this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender])
            return alias
        }
    }

    get_image_from_file(ecid){
        if(!ecid.startsWith('image')) return ecid
        var ecid_obj = this.get_cid_split(ecid)
        if(this.props.app_state.uploaded_data[ecid_obj['filetype']] == null) return 'https://bafkreihhphkul4fpsqougigu4oenl3nbbnjjav4fzkgpjlwfya5ie2tu2u.ipfs.w3s.link/'
        var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]

        if(data == null) return 'https://bafkreihhphkul4fpsqougigu4oenl3nbbnjjav4fzkgpjlwfya5ie2tu2u.ipfs.w3s.link/'

        if(data == null) return
        return data['data']
    }

    render_storefront_price_data(object){
        var variants = object['ipfs'].variants
        var spend_price = 0;
        variants.forEach(variant => {
            var price_data = variant['price_data']
            price_data.forEach(price_item => {
                if(price_item['id'] == 5){
                    if(price_item['amount'] < spend_price || spend_price == 0){
                        spend_price = price_item['amount']
                    }
                }
            });
        });

        if(spend_price == 0){
            var id = ''
            variants.forEach(variant => {
                var price_data = variant['price_data']
                price_data.forEach(price_item => {
                    if(spend_price == 0){
                        spend_price = price_item['amount']
                        id = price_item['id']
                    }
                });
            });
            var text = this.props.app_state.loc['2509i']/* From $ SPEND */
            text = text.replace('$', this.format_account_balance_figure(spend_price))
            text = text.replace(this.props.app_state.loc['3079']/* SPEND */, this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[id])
            
            return(
                <div>
                    <p style={{'font-size': '11px','color': this.props.theme['primary_text_color'],'margin': '1px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', height:'auto', 'word-wrap': 'normal'}}>{text}</p>
                </div>
            )
        }
        var text = this.props.app_state.loc['2509i']/* From $ SPEND */.replace('$', this.format_account_balance_figure(spend_price))
        return(
            <div>
                <p style={{'font-size': '11px','color': this.props.theme['primary_text_color'],'margin': '1px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', height:'auto', 'word-wrap': 'normal'}}>{text}</p>
            </div>
        )
    }




    get_authors_catalogue(object){
        return this.filter_for_taken_down_posts(this.sort_by_author(this.props.get_storefront_items('catalogue'), object))
    }

    when_catalogue_item_clicked(index, object){
        this.setState({get_navigate_storefront_list_detail_tags_object_tags: this.get_navigate_storefront_list_detail_tags_object_tags()})
        var me = this;
        setTimeout(function() {
            me.props.when_catalogue_storefront_item_clicked(object)
        }, (1 * 500));
        
    }   

    sort_by_author(objects, current_album){
        var filtered_objects = [];
        filtered_objects = objects.filter(function (object) {
            return (current_album['author'] == object['author'] && current_album['e5_id'] != object['e5_id'])
        });
        return filtered_objects
    }

    filter_for_taken_down_posts(objects){
        var filtered_objects = []
        objects.forEach(object => {
            if(!this.is_post_taken_down_for_sender(object)){
                filtered_objects.push(object)
            }
        });
        return filtered_objects
    }

    is_post_taken_down_for_sender(object){
        var post_author = object['event'].returnValues.p5
        var me = this.props.app_state.user_account_id[object['e5']]
        if(me == null) me = 1
        if(post_author == me) return false

        if(object['ipfs'].get_take_down_option == null) return false
        var selected_take_down_option = this.get_selected_item2(object['ipfs'].get_take_down_option, 'e')
        if(selected_take_down_option == 1) return true
    }










    render_similar_storefronts(object){
        var he = this.props.height-45
        return(
            <div>
                <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                    <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                        <div style={{padding:'5px 5px 5px 5px'}}>
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['2695h']/* 'Similar Storefronts.' */, 'details':this.props.app_state.loc['2695i']/* 'Other stores with similar tags' */, 'size':'l'})}
                        </div>
                        <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                        <div style={{padding:'5px 10px 5px 10px'}}>
                            {this.render_similar_storefront_items(object)}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    render_similar_storefront_items(object){
        var items = [].concat(this.get_similar_posts(object))

        var middle = this.props.height
        var size = this.props.size;
        if(size == 'l'){
            middle = this.props.height-80;
        }
        if(items.length == 0){
            items = ['0','1'];
            return (
                <div style={{overflow: 'auto'}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        {items.map((item, index) => (
                            <div>
                                {this.is_loading_object_data() == true ? this.render_skeleton_object() :  this.render_empty_object()}
                                <div style={{height: 4}}/>
                            </div>
                        ))}
                    </ul>
                </div>
            );
        }else{
            return ( 
                <div style={{overflow: 'auto'}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px', 'list-style': 'none'}}>
                            <AnimatePresence initial={true}>
                            {items.map((item, index) => (
                                <motion.li key={item['e5_id']} initial={{ opacity: 0, scale:0.95 }} animate={{ opacity: 1, scale:1 }} exit={{ opacity: 0, scale:0.95 }} transition={{ duration: 0.3 }}
                                style={{'padding': '0px'}}>
                                    {this.render_storefront_object(item, index)}
                                    <div style={{height: 4}}/>
                                </motion.li>
                            ))}
                            </AnimatePresence>
                        </ul>
                </div>
            );
        }
    }

    get_similar_posts(object){
        const similar_post_ids = this.props.similar_posts[object['e5_id']] || []
        if(similar_post_ids.length == 0){
            return []
        }
        const similar_objects = this.get_items_from_array_and_pointers(this.props.get_storefront_items(''), similar_post_ids)
        return this.filter_for_taken_down_posts(similar_objects)
    }

    get_items_from_array_and_pointers(all_objects, pointers){
        const objMap = new Map(all_objects.map(o => [o['e5_id'], o]));
        return pointers.map(id => objMap.get(id)).filter(Boolean);
    }










    render_object_tag_price_info(object){
        const tag_price_data = this.get_available_tag_data(object)
        const available_tags = Object.keys(tag_price_data)
        if(available_tags.length == 0) return;

        const selected_tag_pos = this.get_selected_tag(object)
        const get_selected_tags = () => {
            const return_array = []
            selected_tag_pos.forEach(pos => {
                return_array.push(available_tags[pos])
            });
            return return_array
        }
        const selected_tags = get_selected_tags()
        const get_selected_price_data = () => {
            const first_price_data = tag_price_data[selected_tags[0]]
            const other_tags_hashes = () => {
                const return_data = [];
                selected_tags.slice(1).forEach(word => {
                    return_data.push(this.props.app_state.hash_keyord_mapping_data[word])
                });
                return return_data
            }
            const other_tags = other_tags_hashes()
            const filter_all_fun = (target_array, filter_tags) => {
                const setA = new Set(target_array);
                return filter_tags.every(el => setA.has(el));
            }
            const return_array = first_price_data.filter(function (price_hit) {
                const other_tags_array = price_hit['tag_data']['other_tags']
                return (filter_all_fun(other_tags_array, other_tags))
            });
            return return_array
        }
        const price_data = get_selected_price_data()
        const sorted_price_data = this.sortByAttributeDescending(price_data, 'time').reverse()
        const { used_token_ids, used_token_price_data, used_tokens_max } = this.get_tags_used_tokens_and_price_data(sorted_price_data, object['e5'])

        const selected_token_pos = this.get_selected_token(object)
        const selected_token = used_token_ids[selected_token_pos]

        const new_dps = this.get_transaction_tag_data_points(used_token_price_data, selected_token, used_tokens_max)

        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2507e']/* 'Price Distribution.' */, 'details':this.props.app_state.loc['2507f']/* `A chart containing hits at certain price points for your selected tag.` */, 'size':'l'})}
                <div style={{height: 10}}/>

                {this.render_used_tokens(used_token_ids, object, selected_token)}
                <div style={{height: 10}}/>

                {this.render_detail_item('6', {'final_data_points':new_dps.new_dps, 'y_axis_units':' '+this.props.app_state.loc['2507i']/* hits */})}
                <div style={{height: 10}}/>

                {this.render_used_tags(available_tags, object, selected_tags)}
                <div style={{height: 10}}/>

                {this.render_detail_item('3', {'title':this.props.app_state.loc['2642cg']/* 'Y-Axis: ' */+this.props.app_state.loc['2507h']/* Transaction Hits */, 'details':this.props.app_state.loc['2507g']/* 'X-Axis: Price' */, 'size':'s'})}
            </div>
        )
    }

    get_selected_tag(object){
        if(this.state.selected_price_tag[object['e5_id']] == null){
            return [0]
        }else{
            return this.state.selected_price_tag[object['e5_id']]
        }
    }

    get_selected_token(object){
        if(this.state.selected_token_tag[object['e5_id']] == null){
            return 0
        }else{
            return this.state.selected_token_tag[object['e5_id']]
        }
    }

    get_available_tag_data(object){
        const payment_tags = object['ipfs'].entered_indexing_tags.concat(object['ipfs'].entered_title_text.replace(/[^\w\s]|_/g, '').trim().split(/\s+/).filter(word => word.length >= 3))

        const filter_words = this.props.get_stop_words()

        const final_payment_tags = payment_tags.filter(function (tag) {
            return (!filter_words.includes(tag))
        });

        const return_object = {}
        final_payment_tags.forEach(tag => {
            if(this.props.app_state.tag_price_data[tag] != null && this.props.app_state.tag_price_data[tag].length > 0){
                return_object[tag] = this.props.app_state.tag_price_data[tag]
            }
        });

        return return_object
    }

    get_tags_used_tokens_and_price_data(sorted_price_data, filter_e5){
        const used_token_ids = []
        const used_token_price_data = {}
        const used_tokens_max = {}
        const sorted_price_data_to_use = sorted_price_data.filter(function (data_point) {
            return (data_point['e5'] == filter_e5)
        });
        sorted_price_data_to_use.forEach(data_point => {
            const tag_data = data_point['tag_data']
            const amounts = tag_data['amounts']
            amounts.forEach(item => {
                const exchange_id = item['id']
                const amount = item['amount']
                if(!used_token_ids.includes(exchange_id)){
                    used_token_ids.push(exchange_id) 
                    used_tokens_max[exchange_id] = 0   
                }
                if(used_token_price_data[exchange_id] == null){
                    used_token_price_data[exchange_id] = []
                }
                used_token_price_data[exchange_id].push(amount)
                if(bigInt(used_tokens_max[exchange_id]).lesser(amount)){
                    used_tokens_max[exchange_id] = bigInt(amount)
                }
            });
        });

        return { used_token_ids, used_token_price_data, used_tokens_max }
    }

    get_transaction_tag_data_points(used_token_price_data, selected_token, used_tokens_max){
        const data = []
        const price_datapoints = used_token_price_data[selected_token]
        const used_token_max = used_tokens_max[selected_token]
        const price_datapoint_object = {}
        price_datapoints.forEach(data_item => {
            const step = bigInt(used_token_max).divide(1000).plus(1)
            const final_item = bigInt(data_item).divide(step).multiply(step)
            if(price_datapoint_object[final_item] == null){
                price_datapoint_object[final_item] = 0
            }
            price_datapoint_object[final_item]++
        });
        const price_data = Object.keys(price_datapoint_object)
        const price_datapoint_object_as_list = []
        price_data.forEach(price_target_set => {
            price_datapoint_object_as_list.push({'price': price_target_set, 'count': price_datapoint_object[price_target_set]})
        });

        const sorted_price_datapoint_object_as_list = this.sortByAttributeDescending(price_datapoint_object_as_list, 'price').reverse()

        var diff2 = 0.001
        data.push(diff2)
        while(diff2 < sorted_price_datapoint_object_as_list[0]['count']){
            diff2 = (data[data.length-1])*1.001
            data.push(diff2)
        }

        for(var i=0; i<sorted_price_datapoint_object_as_list.length; i++){
            const focused_item = sorted_price_datapoint_object_as_list[i]['count']
            data.push(focused_item)

            if(i==sorted_price_datapoint_object_as_list.length-1){
                var diff = sorted_price_datapoint_object_as_list[i]['count']
                while(diff > 0.0001){
                    diff = data[data.length-1]*0.999
                    data.push(diff)
                }
            }
            else{
                var diff = sorted_price_datapoint_object_as_list[i+1]['count'] - sorted_price_datapoint_object_as_list[i]['count']
                while(diff > 0.0001){
                    diff = data[data.length-1]*0.999
                    data.push(diff)
                }
            }
        }

        const starting_price = bigInt(sorted_price_datapoint_object_as_list[0]['price']).minus(bigInt(sorted_price_datapoint_object_as_list[0]['price']).divide(10000))

        const ending_price = bigInt(sorted_price_datapoint_object_as_list[sorted_price_datapoint_object_as_list.length - 1]['price']).divide(10000).plus(bigInt(sorted_price_datapoint_object_as_list[sorted_price_datapoint_object_as_list.length - 1]['price']))

        var xVal = 1, yVal = 0, original_y_val = 0;
        var dps = [];
        var largest = 0;
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;
        for(var i = 0; i < noOfDps; i++) {
            if(i < 100 && data.length > 200 && xVal < 100 && (factor * (xVal+1)) < data.length){
                var sum = 0
                var slice = data.slice(factor * xVal, factor * (xVal+1))
                for(var j = 0; j < slice.length; j++) {
                    sum += slice[j]
                }
                var result = sum / (slice.length)
                original_y_val = result;
                // yVal =  parseInt(bigInt(result).multiply(100).divide(largest))
                yVal = result
            }
            else{
                original_y_val = data[factor * xVal]
                // yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest))
                yVal = data[factor * xVal]
            }
            if((largest) < (yVal)){
                largest = (yVal)
            }
            var indicator = Math.round(yVal) +' '+ this.props.app_state.loc['2507i']/* 'hits' */
            if(yVal != null && !isNaN(yVal)){
                if(i%(Math.round(noOfDps/3)) == 0 && i != 0 && yVal != 0){
                    dps.push({x: xVal,y: yVal, indexLabel:""+indicator});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            }
        }


        const new_dps = []
        const diff_price = ending_price.minus(starting_price)
        const time_chunk_period = diff_price.divide(dps.length - 1);
        const token_symbol = this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[selected_token]
        dps.forEach((dp, index) => {
            const period_of_x = starting_price.plus(bigInt(dp.x).times(time_chunk_period))
            const final_x = this.format_account_balance_figure_minimized(period_of_x) /* + ' '+token_symbol */
            const new_label = dp['indexLabel'] == null ? null : dp['indexLabel']
            
            if(this.props.app_state.graph_type == 2){
                if(index % 3 == 0 || new_label != null){
                    new_dps.push({x: final_x, y: dp.y, label: new_label})
                }
            }else{
                new_dps.push({x: final_x, y: dp.y, label: new_label})
            }
        });

        return { new_dps }
    }

    render_used_tags(items, object, selected_tags){
        return(
            <div style={{'margin':'3px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '0px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                            {this.render_used_tag_item(item, object, index, selected_tags)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    render_used_tag_item(item, object, index, selected_tags){
        if(selected_tags.includes(item)){
            return(
                <div onClick={() => this.when_used_tag_clicked(item, object, index)}>
                    {this.render_detail_item('4', {'text':item, 'textsize':'13px', 'font':this.props.app_state.font})}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '3px 5px 0px 5px'}}/>
                </div>
            )
        }
        return(
            <div onClick={() => this.when_used_tag_clicked(item, object, index)}>
                {this.render_detail_item('4', {'text':item, 'textsize':'13px', 'font':this.props.app_state.font})}
            </div>
        )
    }

    when_used_tag_clicked(item, object, index){
        const clone = structuredClone(this.state.selected_price_tag)
        if(clone[object['e5_id']] == null){
            clone[object['e5_id']] = [0]
        }
        const position_of_included_tag = clone[object['e5_id']].indexOf(index)
        if(position_of_included_tag != -1){
            clone[object['e5_id']].splice(position_of_included_tag, 1)
        }else{
            clone[object['e5_id']].push(index)
        }
        if(clone[object['e5_id']].length > 0){
            this.setState({selected_price_tag: clone})
        }
    }

    render_used_tokens(items, object, selected_token){
        return(
            <div style={{'margin':'3px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '0px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                            {this.render_used_token_item(item, object, index, selected_token)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    render_used_token_item(item, object, index, selected_token){
        const title = this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[object['e5']+item]
        const details = this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item]
        const image = this.props.app_state.token_thumbnail_directory[object['e5']][item]
        if(item == selected_token){
            return(
                <div onClick={() => this.when_used_token_clicked(item, object, index)}>
                    {this.render_detail_item('14', {'title':title, 'image':image, 'details':details, 'size':'s', 'img_size':30})}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '3px 5px 0px 5px'}}/>
                </div>
            )
        }
        return(
            <div onClick={() => this.when_used_token_clicked(item, object, index)}>
                {this.render_detail_item('14', {'title':title, 'image':image, 'details':details, 'size':'s', 'img_size':30})}
            </div>
        )
    }

    when_used_token_clicked(item, object, index){
        const clone = structuredClone(this.state.selected_token_tag)
        clone[object['e5_id']] = index
        this.setState({selected_token_tag: clone})
    }










    render_purchase_requests_section(object){
        var he = this.props.height-50
        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                    {this.render_storefront_post_top_title(object)}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                    {this.render_storefront_requests(object)}
                </div>
            </div>
        )
    }

    render_storefront_post_top_title(object){
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':'✦ '+object['id'], 'details':this.props.app_state.loc['2642cx']/* 'Purchase Requests' */, 'size':'l'})} 
            </div>
        )
    }

    render_storefront_requests(object){
        var middle = this.props.height-200;
        var size = this.props.size;
        if(size == 'm'){
            middle = this.props.height-100;
        }
        var loaded_items = [].concat(this.get_job_details_responses(object))
        var items = this.append_divider_between_old_messages_and_new_ones(loaded_items)

        if(items.length == 0){
            items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.props.app_state.contractor_applications[object['id']] == null ? this.render_small_skeleton_object() : this.render_small_empty_object()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }else{
            return(
                <div style={{overflow: 'auto'}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    {this.render_storefront_response_item(item, object)}
                                </div>
                            </li> 
                        ))}
                    </ul>
                </div>
            )
        }
    }

    append_divider_between_old_messages_and_new_ones(items){
        if(items.length == 0) return [];
        const last_login_time = this.props.app_state.last_login_time
        const newElement = 'e';
        let closestIndex = 0;
        let minDiff = Infinity;
        items.forEach((obj, i) => {
            const diff = Math.abs((obj['application_expiry_time']*1000) - last_login_time);
            if (diff < minDiff) {
                minDiff = diff;
                closestIndex = i;
            }
        });
        if(closestIndex == items.length - 1){
            return items
        }
        const clone = items.slice()
        clone.splice(closestIndex + 1, 0, newElement);
        return clone;
    }

    get_job_details_responses(object){
        if(object['event'].returnValues.p5 == this.props.app_state.user_account_id[object['e5']]){
            const chain_messages = this.props.app_state.storefront_purchase_requests[object['id']] == null ? [] : this.props.app_state.storefront_purchase_requests[object['id']]
            const socket_messages = this.props.app_state.socket_storefront_purchase_requests[object['id']] == null ? [] : this.props.app_state.socket_contractor_applications[object['id']]
            const all_responses = this.sortByAttributeDescending(chain_messages.concat(socket_messages), 'time')
            return all_responses
        }else{
            var filtered_responses = []
            const chain_messages = this.props.app_state.storefront_purchase_requests[object['id']] == null ? [] : this.props.app_state.storefront_purchase_requests[object['id']]
            const socket_messages = this.props.app_state.socket_storefront_purchase_requests[object['id']] == null ? [] : this.props.app_state.socket_storefront_purchase_requests[object['id']]
            const all_responses = this.sortByAttributeDescending(chain_messages.concat(socket_messages), 'time')
            for(var i=0; i<all_responses.length; i++){
                if(all_responses[i]['applicant_id'] == this.props.app_state.user_account_id[object['e5']]){
                    filtered_responses.push(all_responses[i])
                }
            }
            return filtered_responses
        }
    }

    render_storefront_response_item(item, object){
        if(item == 'e'){
            return(
                <div>
                    {this.render_detail_item('16', {'message':this.props.app_state.loc['2117w']/* new */})}
                </div>
            )
        }
        
        const accepted_title = item['is_response_accepted'] == true ? '🤝 • ':''
        const sender_id = this.get_senders_name2(item['applicant_id'], object)
        return(
            <div onClick={() => this.view_storefron_purchase_request(item, object)}>
                {this.render_detail_item('3', {'title':accepted_title+sender_id+' • '+(new Date(item['application_expiry_time'] * 1000).toLocaleString()), 'details':(new Date(item['time']*1000).toLocaleString())+' • '+this.get_time_diff((Date.now()/1000) - (parseInt(item['time'])))+this.props.app_state.loc['1698a']/* ' ago' */, 'size':'l'})}
            </div>
        );
    }

    get_senders_name2(sender, object){
        // var object = this.get_mail_items()[this.props.selected_mail_item];
        if(sender == this.props.app_state.user_account_id[object['e5']]){
            return this.props.app_state.loc['2785']/* 'You' */
        }else{
            var alias = (this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender] == null ? sender : this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender])
            return alias
        }
    }

    get_expiry_time(item){
        var time_diff = item['application_expiry_time'] - Math.round(Date.now()/1000)
        var t = ''
        if(time_diff < 0){
            t = this.get_time_diff(time_diff*-1) +this.props.app_state.loc['1698a']/* ' ago.' */
        }else{
            t = this.props.app_state.loc['1698b']/* 'In ' */+this.get_time_diff(time_diff)
        }

        return t
    }

    view_storefron_purchase_request(item, object){
        if(!this.props.app_state.has_wallet_been_set){
            this.props.notify(this.props.app_state.loc['2906']/* 'You need to set your wallet first.' */, 5000)
            return;
        }
        this.open_view_storefront_purchase_request_ui(item, object)
    }

    open_view_storefront_purchase_request_ui(item, object){
        this.props.open_view_storefront_request_ui(item, object)
    }
















    render_bag_recepits_section(object){
        var he = this.props.height-50
        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                    {this.render_storefront_bag_receipts_top_title(object)}
                    <div style={{margin:'5px 10px 0px 10px'}}>
                        <TextInput font={this.props.app_state.font} height={20} placeholder={this.props.app_state.loc['2642da']/* Filter by Bag Id...' */} when_text_input_field_changed={this.when_bag_id_search_text_input_field_changed.bind(this)} text={this.state.bag_id_search_text} theme={this.props.theme}/>
                    </div>
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                    {this.render_storefront_bag_receipts(object)}
                </div>
            </div>
        )
    }

    when_bag_id_search_text_input_field_changed(text){
        this.setState({bag_id_search_text: text})
    }

    render_storefront_bag_receipts_top_title(object){
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':'✦ '+object['id'], 'details':this.props.app_state.loc['2642cz']/* 'Bag Receipts' */, 'size':'l'})} 
            </div>
        )
    }

    render_storefront_bag_receipts(object){
        var middle = this.props.height-200;
        var size = this.props.size;
        if(size == 'm'){
            middle = this.props.height-100;
        }
        var items = [].concat(this.get_storefront_bag_receipt_messages(object))

        if(items.length == 0){
            items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.props.app_state.storefront_payment_update_data[object['e5_id']] == null ? this.render_small_skeleton_object() : this.render_small_empty_object()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }else{
            return(
                <div style={{overflow: 'auto'}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    {this.render_storefront_bag_receipt_item(item, object)}
                                </div>
                            </li> 
                        ))}
                    </ul>
                </div>
            )
        }
    }

    get_storefront_bag_receipt_messages(object){
        const my_account = this.props.app_state.user_account_id[object['e5']] == null ? 1 : this.props.app_state.user_account_id[object['e5']]
        if(object['event'].returnValues.p5 != my_account.toString()){
            return []
        }
        const data = this.props.app_state.storefront_payment_update_data[object['e5_id']] || []
        const sorted = this.sortByAttributeDescending(data, 'time')

        if(this.state.bag_id_search_text.trim() == ''){
            return sorted
        }else{
            const bag_id_search = this.state.bag_id_search_text.trim()
            const filtered = sorted.filter((item) => {
                return (item['id'].toString().startsWith(bag_id_search) || item['author'].toString().startsWith(bag_id_search))
            })
            return filtered
        }
    }

    render_storefront_bag_receipt_item(item, object){
        const sender_id = this.get_senders_name2(item['author'], object)
        console.log('render_storefront_bag_receipt_item','item', item)
        const id = item['id']
        return(
            <div onClick={() => this.view_storefron_bag_receipt_item(item, object)}>
                {this.render_detail_item('3', {'title':id+' • '+sender_id, 'details':(new Date(item['time']*1000).toLocaleString())+' • '+this.get_time_diff((Date.now()/1000) - (parseInt(item['time'])))+this.props.app_state.loc['1698a']/* ' ago' */, 'size':'l'})}
            </div>
        );
    }

    view_storefron_bag_receipt_item(item, object){
        this.props.show_dialog_bottomsheet({'item':item, 'object':object}, 'view_storefront_bag_receipt_item')
    }












    render_object_refunds_section(object){
        var he = this.props.height-50
        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                    {this.render_storefront_refunds_top_title(object)}
                    <div style={{margin:'5px 10px 0px 10px'}}>
                        <TextInput font={this.props.app_state.font} height={20} placeholder={this.props.app_state.loc['2642dm']/* 'Account Id...' */} when_text_input_field_changed={this.when_refund_account_search_text_input_field_changed.bind(this)} text={this.state.refund_search_text} theme={this.props.theme}/>
                    </div>
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                    {this.render_storefront_refund_requests(object)}
                </div>
            </div>
        )
    }

    when_refund_account_search_text_input_field_changed(text){
        this.setState({refund_search_text: text})
    }

    render_storefront_refunds_top_title(object){
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':'✦ '+object['id'], 'details':this.props.app_state.loc['2642de']/* 'Order Refund Requests.' */, 'size':'l'})} 
            </div>
        )
    }

    render_storefront_refund_requests(object){
        var middle = this.props.height-200;
        var size = this.props.size;
        if(size == 'm'){
            middle = this.props.height-100;
        }
        var items = [].concat(this.get_storefront_refund_requests(object))

        if(items.length == 0){
            items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.props.app_state.is_loading_storefront_refund_requests[object['e5_id']] == null ? this.render_small_skeleton_object() : this.render_small_empty_object()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }else{
            return(
                <div style={{overflow: 'auto'}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        {items.map((item, index) => (
                            <li style={{'padding': '2px 5px 2px 5px'}}>
                                <div key={index}>
                                    {this.render_storefront_refund_request_item(item, object)}
                                </div>
                            </li> 
                        ))}
                    </ul>
                </div>
            )
        }
    }

    get_storefront_refund_requests(object){
        const request_data = this.props.app_state.storefront_refund_requests[object['e5_id']] || {}
        const selected_item = this.get_selected_item(this.state.navigate_view_storefront_list_detail_tags_object, this.props.app_state.loc['2642dd']/* 'refunds' */);

        let all_requests = Object.values(request_data)
        console.log('get_storefront_refund_requests', 'all refund requests', all_requests)
        const account = this.props.app_state.user_account_id[object['e5']]
        if(object['author'] != account){
            //sender is not author, filter for authors entries.
            all_requests = all_requests.filter((request_item) => {
                return request_item['sender_account'] == this.props.app_state.user_account_id[request_item['sender_account_e5']]
            })
        }
        const filter_by_searched_text = (item) => {
            return (
                this.state.refund_search_text == '' ||
                this.state.refund_search_text == item['sender_account'] ||
                this.state.refund_search_text == item['alias']
            )
        }
        if(selected_item == this.props.app_state.loc['2695g']/* 'all' */){
            return all_requests.filter(filter_by_searched_text)
        }
        else if(selected_item == this.props.app_state.loc['2642di']/* 'pending ⏳' */){
            return all_requests.filter((item) => {
                return this.props.app_state.storefront_refund_approvals[object['e5_id']]?.[item['purchase_identifier']] == null;
            }).filter(filter_by_searched_text)
        }
        else if(selected_item == this.props.app_state.loc['2642dj']/* 'approved 🟢' */){
            return all_requests.filter((item) => {
                return this.props.app_state.storefront_refund_approvals[object['e5_id']]?.[item['purchase_identifier']] != null;
            }).filter(filter_by_searched_text)
        }
        else if(selected_item == this.props.app_state.loc['2642dl']/* 'finalized ✅' */){
            return all_requests.filter((item) => {
                return this.props.app_state.storefront_refund_finalizations[object['e5_id']]?.[item['purchase_identifier']] != null;
            }).filter(filter_by_searched_text)
        }


    }

    render_storefront_refund_request_item(item, object){
        const alias_or_account_id = item['alias'] == null ? number_with_commas(item['sender_account']) : item['alias'] + ' • ' +item['sender_account']
        const title = this.props.app_state.loc['2642df']/* From $ */.replace('$', alias_or_account_id)
        const is_refund_request_approved = this.props.app_state.storefront_refund_approvals[object['e5_id']]?.[item['purchase_identifier']] != null
        let footer = is_refund_request_approved == true ? this.props.app_state.loc['2642dg']/* '🟢 Refund Request Approved.' */ : this.props.app_state.loc['2642dh']/* '⚠️ Refund Request Pending.' */

        const is_refund_request_finalized = this.props.app_state.storefront_refund_finalizations[object['e5_id']]?.[item['purchase_identifier']] != null
        if(is_refund_request_finalized == true){
            footer = this.props.app_state.loc['2642dk']/* '✅ Refund Request Fulfilled.' */
        }
        return(
            <div onClick={() => this.view_storefront_refund_request_item(item, object)}>
                {this.render_detail_item('3', {'title':title, 'details':(new Date(item['time']).toLocaleString())+' • '+this.get_time_diff((Date.now()/1000) - (parseInt(item['time']/1000)))+this.props.app_state.loc['1698a']/* ' ago' */, 'size':'l', 'footer': footer})}
            </div>
        );
    }

    view_storefront_refund_request_item(item, object){
        this.props.show_dialog_bottomsheet({'item':item, 'object':object}, 'view_storefront_refund_request_item')
    }
















    render_storefront_message_activity(object){
        var he = this.props.height-100
        if(this.get_focused_message(object) != null) he = this.props.height-165
        he = he+30-(this.state.text_input_field_height == null ? 30 : 
            (this.state.text_input_field_height < 30 ? 30 : this.state.text_input_field_height));
        var side_buttons_margin_top = (this.state.text_input_field_height == null ? 0 : 
            (this.state.text_input_field_height-35 < 0 ? 0 : this.state.text_input_field_height-35))
        var size = this.props.screensize
        var ww = this.state.screen_width - 50
        return(
            <div>
                <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px', 'max-width':'470px'}}>
                    <div onScroll={event => this.handleScroll(event, object)} style={{ 'overflow-y': 'hidden', height: he, padding:'5px 0px 5px 0px'}}>
                        {/* <Tags font={this.props.app_state.font} page_tags_object={this.state.comment_structure_tags} tag_size={'l'} when_tags_updated={this.when_comment_structure_tags_updated.bind(this)} theme={this.props.theme}/> */}
                        {this.render_top_title(object)}
                        {/* {this.render_focus_list(object)} */}
                        <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                        {this.render_sent_received_messages(object, he)}
                    </div>
                </div>
                <div style={{height:5}}/>
                {this.render_focused_message(object)}
                <div style={{'display': 'flex','flex-direction': 'row','margin':'0px 0px 5px 5px', width: this.state.screen_width}}>
                    <div style={{'margin':`${side_buttons_margin_top}px 0px 0px 0px`}}>
                        {/* {this.render_image_picker()} */}
                        <div>
                            <div style={{'position': 'relative', 'width':45, 'height':45, 'padding':'0px 0px 0px 0px'}} onClick={()=> this.when_circle_clicked(object)}>
                                <img alt="" src={this.props.app_state.static_assets['e5_empty_icon3']} style={{height:45, width:'auto', 'z-index':'1' ,'position': 'absolute'}}/>
                            </div>
                        </div>
                    </div>
                    <div style={{width:10}}/>
                    <div style={{'margin': '0px 0px 0px 0px', width:ww-65}}>
                        <TextInput ref={(el) => (this.message_input = el)} font={this.props.app_state.font} height={20} placeholder={this.props.app_state.loc['1039']/* 'Enter Message...' */} when_text_input_field_changed={this.when_entered_text_input_field_changed.bind(this)} when_text_input_field_height_changed={this.when_text_input_field_height_changed.bind(this)}  text={this.state.entered_text} theme={this.props.theme} when_enter_tapped={() => this.add_message_to_stack(object)}/>
                    </div>
                    <div className="text-end" style={{'padding': '5px 0px 0px 0px', 'margin':`${side_buttons_margin_top}px 0px 0px 0px`}} >
                        <button
                            onMouseDown={(e) => {
                                e.preventDefault();
                                this.add_message_to_stack(object);
                            }}
                            style={{ background: 'none', border: 'none' }}
                        >
                            <div className="text-end">
                                {this.render_detail_item('17', {'src':this.props.theme['add_text'], 'style': { height:37, width:'auto' }})}
                            </div>
                        </button>
                    </div>
                </div>
            </div> 
        )
    }

    when_text_input_field_height_changed(height){
        this.setState({text_input_field_height: height})
    }

    when_circle_clicked = (object) => {
        let me = this;
        if(Date.now() - this.last_all_click_time2 < 200){
            clearTimeout(this.all_timeout);
            //double tap
            me.scroll_to_bottom()
        }else{
            this.all_timeout = setTimeout(function() {
                clearTimeout(this.all_timeout);
                // single tap
                me.show_add_comment_bottomsheet(object)
            }, 200);
        }
        this.last_all_click_time2 = Date.now();
    }

    scroll_to_bottom(){
        this.is_auto_scrolling = true
        this.messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
        this.virtuoso_list?.scrollToIndex({
            index: "LAST",
            behavior: "smooth"
        });
        var me = this;
        setTimeout(function() {
            me.is_auto_scrolling = false
        }, (1 * 500));
    }

    handleScroll = (event, object) => {
        if(!this.is_auto_scrolling) this.has_user_scrolled[object['e5_id']] = true
    };

    render_focused_message(object){
        var item = this.get_focused_message(object);
        if(item != null){
            return(
                <div style={{'padding': '7px 15px 10px 15px','margin':'0px 70px 5px 50px', 'background-color': this.props.theme['messsage_reply_background'],'border-radius': '10px 10px 10px 10px'}} onClick={()=>this.unfocus_message(object)}> 
                    <div className="row" style={{'padding':'0px 0px 0px 0px'}}>
                        <div className="col-9" style={{'padding': '0px 0px 0px 14px', 'height':'20px' }}> 
                            <p style={{'color': this.props.theme['primary_text_color'], 'font-size': '14px', 'margin':'0px'}} >{this.get_sender_title_text(item, object)}</p>
                        </div>
                        <div className="col-3" style={{'padding': '0px 15px 0px 0px','height':'20px'}}>
                            <p style={{'color': this.props.theme['secondary_text_color'], 'font-size': '9px', 'margin': '3px 0px 0px 0px'}} className="text-end">{this.get_time_difference(item['time'], object)}</p>
                        </div>
                    </div>
                    <p style={{'font-size': '11px','color': this.props.theme['secondary_text_color'],'margin': '0px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', 'white-space': 'pre-line'}}>{this.truncate(item['message'], 37)}</p>
                </div>
            )
        }
    }

    when_comment_structure_tags_updated(tag_obj){
        this.setState({comment_structure_tags: tag_obj})
    }

    show_add_comment_bottomsheet(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        var focused_message_id = this.get_focused_message(object) != null ? this.get_focused_message(object) : 0
        var setting = this.get_selected_item2(object['ipfs'].chatroom_enabled_tags_object, 'e')

        if(setting == 2/* 'disabled' */){
            this.props.notify(this.props.app_state.loc['2642']/* 'The activity section has been disabled.' */, 4200)
            return;
        }
        this.props.show_add_comment_bottomsheet(object, focused_message_id, 'storefront', null, this.state.entered_text)
    }
  

    render_top_title(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        var top_title = object['ipfs'] == null ? '': object['ipfs'].entered_title_text
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2052']/* 'In ' */+object['id'], 'details':this.truncate(top_title, 400), 'size':'l'})} 
            </div>
        )
    }

    constructor(props) {
        super(props);
        this.messagesEnd = React.createRef();
        this.has_user_scrolled = {}
        this.locationPickerRef = React.createRef();
    }

    componentDidUpdate(prevProps){
        const prevCount = this.get_previous_state_messages(prevProps).length
        const currentCount = this.get_message_count().length
        
        if (currentCount > prevCount) {
            const added = currentCount - prevCount;
            this.setState(prev => ({
                startIndex: prev.startIndex - added
            }));
        }

        if(prevProps.app_state.width != this.props.app_state.width){
            this.setState({screen_width: this.screen.offsetWidth})
        }
    }

    get_previous_state_messages(prevProps){
        var object = this.get_item_in_array(this.get_storefront_items(), this.props.selected_storefront_item);
        if(object == null) return [];
        const chain_messages = prevProps.app_state.object_messages[object['e5_id']] == null ? [] : prevProps.app_state.object_messages[object['e5_id']]
        const socket_messages = prevProps.app_state.socket_object_messages[object['e5_id']] == null ? [] : prevProps.app_state.socket_object_messages[object['e5_id']]
        const all_messages = this.sortByAttributeDescending(chain_messages.concat(socket_messages), 'time')
        const items = this.filter_messages_for_blocked_accounts(all_messages)
        var stacked_items = [].concat(this.get_stacked_items2(object, prevProps)).reverse()
        return stacked_items.concat(items)
    }

    get_message_count(){
        var object = this.get_item_in_array(this.get_storefront_items(), this.props.selected_storefront_item);
        if(object == null) return [];
        var items = [].concat(this.get_convo_messages(object)).reverse()
        var stacked_items = [].concat(this.get_stacked_items(object)).reverse()
        return stacked_items.concat(items)
    }

    get_stacked_items2(object, prevProps){
        // var object = this.get_post_items()[this.props.selected_audio_item];
        var convo_id = object['id']

        var stack = prevProps.app_state.stack_items
        var stacked_items = []
        for(var i=0; i<stack.length; i++){
            if(stack[i].type == this.props.app_state.loc['1502']/* 'storefront-messages' */){
                for(var e=0; e<stack[i].messages_to_deliver.length; e++){
                    var message_obj = stack[i].messages_to_deliver[e]
                    if(message_obj['id'] == convo_id){
                        stacked_items.push(message_obj)
                    }
                }
            }
        }
        return stacked_items
    }

    render_sent_received_messages(object, he){
        // var middle = this.props.height-240;
        // if(this.get_focused_message(object) != null) middle = this.props.height-290
        var middle = he - 100
        // if(this.get_focused_message(object) != null) middle = he - 185
        // var size = this.props.size;
        // if(size == 'm'){
        //     middle = this.props.height-100;
        // }
        var items = [].concat(this.get_convo_messages(object)).reverse()
        var stacked_items = [].concat(this.get_stacked_items(object)).reverse()
        var final_items = stacked_items.concat(items)

        if(items.length == 0 && stacked_items.length == 0){
            items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.props.app_state.object_messages[object['e5_id']] == null || this.props.app_state.socket_object_messages[object['e5_id']] == null ? this.render_small_skeleton_object() : this.render_small_empty_object()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }
        else{
            var selected_view_option = this.get_selected_item(this.state.comment_structure_tags, 'e')
            if(selected_view_option == this.props.app_state.loc['1671']/* 'channel-structure' */){
                return(
                <div onScroll={event => this.handleScroll(event, object)} style={{overflow: 'hidden', height: middle}}>
                    <div style={{ 'padding': '0px 0px 0px 0px'}}>
                        {this.render_messages(final_items, object, middle)}
                        <div ref={this.messagesEnd} style={{display:'none'}}/>
                    </div>
                </div>
            )
            }
            else if(selected_view_option == this.props.app_state.loc['a2527ca']/* 'ratings ⭐' */){
                var groups = this.filter_ratings(final_items)
                var selected_ratings = this.get_selected_ratings(groups, object)
                return(
                    <div onScroll={event => this.handleScroll(event, object)} style={{overflow: 'hidden', height: middle}}>
                        {this.render_filter_option_picker(groups, object)}
                        <div style={{height: 10}}/>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {this.render_messages(selected_ratings, object, middle-60)}
                            {/* <div ref={this.messagesEnd} style={{display:'none'}}/> */}
                        </ul>
                    </div>
                )
            }
            else{
                return(
                    <div onScroll={event => this.handleScroll(event, object)} style={{overflow: 'hidden', height: middle}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            <div ref={this.messagesEnd} style={{display:'none'}}/>
                            {this.render_all_comments(object, middle)}
                        </ul>
                    </div>
                )
            }
        }
    }

    get_selected_ratings(groups, object){
        var selected = this.state.selected_rating_group_filter[object['e5_id']]
        if(selected == 'bottom'){
            return groups.bottom
        }
        else if(selected == 'middle'){
            return groups.middle
        }
        else if(selected == 'top'){
            return groups.high
        }
        else{
            return groups.all
        }
    }

    filter_ratings(items){
        const groups = {bottom:[], middle:[], high:[], all:[]}
        items.forEach(item => {
            const rating = item['rating']
            if(rating != null){
                const rating_total = item['rating_total']
                const percentage = Math.floor((rating/rating_total) * 100)
                if(percentage > 66){
                    groups.high.push(item)
                }
                else if(percentage > 33){
                    groups.middle.push(item)
                }
                else{
                    groups.bottom.push(item)
                }
                groups.all.push(item)
            }
        });
        return groups
    }

    render_filter_option_picker(groups, object){
        return(
            <div style={{'margin':'0px 0px 0px 0px','padding': '0px 0px 0px 3px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={()=> this.set_rating_filter_preference('bottom', object)}>
                        <div>
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527cb']/* 'Bottom  ratings' */, 'details':this.format_number(groups.bottom.length), 'size':'s'})}
                            {this.render_line_if_selected('bottom', object)}
                        </div>
                        <div style={{width: 10}}/>
                    </li>
                    <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={()=> this.set_rating_filter_preference('middle', object)}>
                        <div>
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527cc']/* 'Middle  ratings' */, 'details':this.format_number(groups.middle.length), 'size':'s'})}
                            {this.render_line_if_selected('middle', object)}
                        </div>
                        <div style={{width: 10}}/>
                    </li>
                    <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={()=> this.set_rating_filter_preference('top', object)}>
                        <div>
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527cd']/* 'Top  ratings' */, 'details':this.format_number(groups.high.length), 'size':'s'})}
                            {this.render_line_if_selected('top', object)}
                        </div>
                        <div style={{width: 10}}/>
                    </li>
                </ul>
            </div>
        )
    }

    render_line_if_selected(option, object){
        if(this.state.selected_rating_group_filter[object['e5_id']] == option){
            return(
                <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '3px 5px 0px 5px'}}/>
            )
        }
    }

    format_number(number){
        if(number == 0){
            return '000'
        }
        return number_with_commas(number)
    }

    set_rating_filter_preference(option, object){
        var clone = structuredClone(this.state.selected_rating_group_filter)
        if(clone[object['e5_id']] == option){
            clone[object['e5_id']] = null
        }else{
            clone[object['e5_id']] = option
        }
        this.setState({selected_rating_group_filter: clone})
    }




    render_messages(items, object, middle){
        // var middle = this.props.height-200;        
        if(items.length == 0){
            var items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.props.app_state.object_messages[object['e5_id']]  == null || this.props.app_state.socket_object_messages[object['e5_id']] == null ? this.render_small_skeleton_object() : this.render_small_empty_object()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }else{
            const reversed_items = items.slice().reverse()
            return(
                <div style={{}}>
                    <Virtuoso
                        ref={(el) => (this.virtuoso_list = el)}
                        style={{ height: middle }}
                        totalCount={items.length}
                        initialTopMostItemIndex={items.length-1}
                        followOutput={false}
                        alignToBottom={true}
                        firstItemIndex={this.state.startIndex}
                        itemContent={(index) => {
                            const localIndex = index - this.state.startIndex;
                            const item = reversed_items[localIndex];
                            if (!item) return null;
                            const ref_item = index == items.length - 1 ? this.messagesEnd : null;
                            return (
                                <div>
                                    <AnimatePresence initial={true} mode="popLayout">
                                        <motion.div key={item['message_id']} initial={{ opacity: 0, scale:0.95 }} animate={{ opacity: 1, scale:1 }} exit={{ opacity: 0, scale:0.95 }} transition={{ duration: 0.3 }} style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                            <div>
                                                {this.render_message_as_focused_if_so(item, object)}
                                                <div style={{height:3}}/>
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>
                                    {/* <div style={{'padding': '2px 5px 2px 5px'}}>
                                        {this.render_message_as_focused_if_so(item, object)}
                                        <div style={{height:3}}/>
                                    </div> */}
                                </div>
                            );
                        }}
                    />
                    {/* <VList
                        ref={(el) => (this.virtuoso_list = el)}
                        style={{ height: middle }}
                        onScroll={(offset) => {
                            const atBottom = offset < 80;
                            if (!atBottom) {
                                this.has_user_scrolled[this.props.selected_storefront_item] = true;
                            }
                        }}
                    >
                        {reversed_items.map((item, index) => {
                            const ref_item = index == items.length - 1 ? this.messagesEnd : null;
                            return (
                                <div>
                                    <AnimatePresence initial={true} mode="popLayout">
                                        <motion.div key={item['message_id']} initial={{ opacity: 0, scale:0.95 }} animate={{ opacity: 1, scale:1 }} exit={{ opacity: 0, scale:0.95 }}  transition={{ duration: 0.3 }} style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                            <div>
                                                {this.render_message_as_focused_if_so(item, object)}
                                                <div style={{height:3}}/>
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </VList>   */}
                </div>
            )
        }
        
    }

    focus_message(item, object){
        var clone = JSON.parse(JSON.stringify(this.state.focused_message))
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]

        if(this.state.focused_message[object['id']] != item){
            clone[object['id']] = item
            if(clone['tree'][object['id']] == null) {
                clone['tree'][object['id']] = []
            }
            // if(!this.includes_function(clone['tree'][object['id']], item)){
            // }
            clone['tree'][object['id']].push(item)
        }
        this.setState({focused_message: clone})
    }

    // includes_function(array, item){
    //     var return_value = false;
    //     array.forEach(element => {
    //         if(element['id'] == item['id']){
    //             console.log('found clone: '+item['id'])
    //             return_value = true
    //         }
    //     });
    //     return return_value
    // }

    unfocus_message(object){
        var clone = JSON.parse(JSON.stringify(this.state.focused_message))
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        if(clone['tree'][object['id']] != null){
            var index = this.get_index_of_item(object)
            if(index != -1){
                clone['tree'][object['id']].splice(index, 1)
            }
        }

        var latest_message = clone['tree'][object['id']].length > 0 ? clone['tree'][object['id']][clone['tree'][object['id']].length -1] : null
        clone[object['id']] = latest_message
        this.setState({focused_message: clone})
    }

    get_index_of_item(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        var focused_item = this.state.focused_message[object['id']]
        var focused_items = this.state.focused_message['tree'][object['id']]
        var pos = -1
        for(var i=0; i<focused_items.length; i++){
            if(focused_items[i]['message_id'] == focused_item['message_id']){
                pos = i
                break
            }
        }
        return pos
    }


    render_message_as_focused_if_so(item, object){
        return(
            <div>
                <SwipeableList>
                        <SwipeableListItem
                            swipeRight={{
                            content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['2507a']/* Reply */}</p>,
                            action: () => this.focus_message(item, object)
                            }}
                            swipeLeft={{
                            content: <p style={{'color': this.props.theme['primary_text_color']}}>{this.props.app_state.loc['2908']/* Delete. */}</p>,
                            action: () => this.props.delete_message_from_stack(item, this.props.app_state.loc['1502']/* 'storefront-messages' */)
                            }}
                            >
                            <div style={{width:'100%', /* 'background-color':this.props.theme['send_receive_ether_background_color'] */}}>{this.render_stack_message_item(item, object)}</div>
                        </SwipeableListItem>
                    </SwipeableList>
            </div>
        )
    }

    when_message_clicked = (event, item, focused_message) => {
        let me = this;
        if(Date.now() - this.last_all_click_time < 200){
            //double tap
            me.when_message_double_tapped(item)
            clearTimeout(this.all_timeout);
        }else{
            this.all_timeout = setTimeout(function() {
                clearTimeout(this.all_timeout);
                // single tap
                
            }, 200);
        }
        this.last_all_click_time = Date.now();
    }


    when_message_double_tapped(item){
        var message = item['message'];
        this.copy_to_clipboard(message)
    }

    copy_to_clipboard(signature_data){
        navigator.clipboard.writeText(signature_data)
        this.props.notify(this.props.app_state.loc['1692']/* 'Copied message to clipboard.' */, 1600)
    }


    show_visible(item){
        var clone = this.state.visible_hidden_messages.slice()
        if(!clone.includes(item['message_id'])){
            clone.push(item['message_id'])
        }
        this.setState({visible_hidden_messages: clone})
    }


    render_stack_message_item(item, object){
        if(this.is_sender_in_blocked_accounts(item, object)){
            return(
                <div onClick={()=>this.show_visible(item)}>
                    <div style={{height:60, width:'100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px','padding':'10px 0px 10px 10px', 'display': 'flex', 'align-items':'center','justify-content':'center'}}>
                        <div style={{'margin':'10px 20px 10px 0px'}}>
                            <img src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
                        </div>
                    </div>
                </div>
            )
        }
        var size = item['size'] == null ? '15px' : item['size'];
        var font = item['font'] == null ? this.props.app_state.font : item['font']
        var word_wrap_value = this.longest_word_length(item['message']) > 53 ? 'break-all' : 'normal'
        var line_color = item['sender'] == this.props.app_state.user_account_id[item['sender_e5']] ? this.props.theme['secondary_text_color'] : this.props.theme['send_receive_ether_background_color']
        var text = this.format_message(item['message'], object)
        // const parts = text.split(/(\d+)/g);
        const parts = this.split_text(text);
        const border_radii = item['sender'] == this.props.app_state.user_account_id[item['sender_e5']] ? '7px 0px 0px 7px': '7px'

        const c = this.props.get_my_state_color()
        const background_color = item['sender'] == this.props.app_state.user_account_id[item['sender_e5']] ? this.props.theme['my_messages_color'][c] : this.props.theme['view_group_card_item_background']

        return(
            <div>
                <div style={{'background-color': line_color,'margin': '0px 0px 0px 0px','border-radius': border_radii}}>
                    <div style={{'background-color': this.props.theme['send_receive_ether_background_color'],'margin': '0px 1px 0px 0px','border-radius': border_radii}}>
                        <div style={{'padding': '7px 15px 10px 15px','margin':'0px 0px 0px 0px', 'background-color': background_color,'border-radius': border_radii}}>
                            <div className="row" style={{'padding':'0px 0px 0px 0px'}}>
                                <div className="col-9" style={{'padding': '0px 0px 0px 14px', 'height':'20px' }}> 
                                    <p className="fw-bold" style={{'color': this.props.theme['primary_text_color'], 'font-size': '14px', 'margin':'0px'}} onClick={()=>this.props.add_id_to_contacts(item['sender'], item, object)} >{this.get_sender_title_text(item, object)}</p>
                                </div>
                                <div className="col-3" style={{'padding': '0px 15px 0px 0px','height':'20px'}}>
                                    <p style={{'color': this.props.theme['secondary_text_color'], 'font-size': '9px', 'margin': '3px 0px 0px 0px'}} className="text-end">{this.get_time_difference(item['time'], object)}</p>
                                </div>
                            </div>
                            <p style={{'font-size': size,'color': this.props.theme['secondary_text_color'],'margin': '0px 0px 0px 0px','font-family': font,'text-decoration': 'none', 'white-space': 'pre-line', 'word-break': word_wrap_value}} onClick={(e) => this.when_message_clicked(e, item)}><Linkify options={this.linkifyOptions}  /* options={{target: '_blank'}} */>{
                                parts.map((part, index) => {
                                    const num = part.startsWith('e') ? parseInt(part.replace('e',''), 10): parseInt(part, 10);
                                    const isId = !isNaN(num) && num > 1000 && part.startsWith('e') && (part.match(/e/g) || []).length == 1;
                                    const is_account_link = isNaN(part.replace('@', '')) && part.startsWith('@') && (part.match(/@/g) || []).length == 1;
                                    if (isId || is_account_link) {
                                        return (
                                            <span key={index} style={{'width': 'fit-content', 'background-color': this.props.theme['tag_background_color'], 'border-radius': '7px', 'box-shadow': '0px 0px 1px 1px '+this.props.theme['tag_shadow'], cursor: 'pointer'}} onClick={() => (isId ? this.when_e5_link_tapped(num) : this.props.show_account_details(part.replace('@','')))}>
                                                <span style={{'color': this.props.theme['tag_text_color'], 'font-size': '12px', 'padding':' 3px 11px 3px 11px', 'text-align': 'justify', 'font-family': this.props.font}} className="text-center">{part}</span>
                                            </span>
                                        );
                                    }
                                    return <span key={index}>{this.mask_word_if_censored(part, object)}</span>;
                                })
                            }</Linkify></p>
                            {this.render_markdown_in_message_if_any(item)}
                            {this.render_rating_if_valid(item)}
                            {this.render_images_if_any(item)}
                            {this.get_then_render_my_awards(item, object)}
                            {/* <p style={{'font-size': '8px','color': this.props.theme['primary_text_color'],'margin': '1px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', 'white-space': 'pre-line'}} className="fw-bold">{this.get_message_replies(item, object).length} {this.props.app_state.loc['1693']}</p> */}
                        </div>
                    </div>
                </div>  
                {this.render_pdfs_if_any(item)}
                {this.render_response_if_any(item, object)}
                {this.show_moderator_note_for_comment_if_any(item)}
            </div>
        )
        
    }

    linkifyOptions = {
        render: {
            url: ({ attributes, content }) => (
                <a
                {...attributes}
                onClick={(e) => this.handleLinkClick(e.target.href, e)}
                style={{ color: this.props.theme['secondary_text_color'], cursor: "pointer" }}
                className="custom-link"
                >
                {content}
                </a>
            )
        }
    };

    handleLinkClick = (url, e) => {
        e.preventDefault(); // stop normal navigation
        this.props.show_view_iframe_link_bottomsheet(url)
    };

    show_moderator_note_for_comment_if_any(item){
        if(this.props.app_state.moderator_notes_by_my_following.length == 0 || item['sender'] == this.props.app_state.user_account_id[item['sender_e5']]) return;
        var note_to_apply = []
        for(var n=0; n<this.props.app_state.moderator_notes_by_my_following.length; n++){
            const focused_note = this.props.app_state.moderator_notes_by_my_following[n]
            var hit_count = 0
            for(var k=0; k<focused_note['keywords'].length; k++){
                const keyword_target = focused_note['keywords'][k]
                if(item['message'].includes(keyword_target)){
                    hit_count ++
                }
                else if(item['markdown'] != null && item['markdown'].includes(keyword_target)){
                    hit_count++
                }
            }

            if(((focused_note['type'] == 'all' && hit_count == focused_note['keywords'].length) || (focused_note['type'] == 'one' && hit_count != 0)) && focused_note['visibility_end_time'] >= (Date.now()/1000)){
                note_to_apply.push(focused_note)
            }
        }
        if(note_to_apply.length != 0){
            const identifier = item['message_id']
            const note_index = this.state.note_index == null || this.state.note_index[identifier] == null ? 0 : this.state.note_index[identifier];
            const note_count_message = `(${note_index+1}/${note_to_apply.length})`
            return(
                <div>
                    <div style={{height:5}}/>
                    <div onClick={() => this.update_note_index(note_to_apply, identifier)}>
                        {this.render_detail_item('3', {'size':'s', 'title':this.props.app_state.loc['1593is']/* '⚠️ Moderator Note $' */.replace('$', note_count_message), 'details':note_to_apply[note_index]['message']})}
                        {this.props.render_files_part(note_to_apply[note_index]['entered_file_objects'])}
                    </div>
                </div>
            )
        }
    }

    update_note_index(note_to_apply, identifier){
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

    render_rating_if_valid(item){
        if(item['rating'] != null){
            return(
                <div>
                    {this.render_detail_item('15',{'rating': item['rating'], 'rating_total':item['rating_total']})}
                </div>
            )
        }
    }

    split_text(text){
        if(text == null) return []
        return this.mask_profane_words(text).match(/\s+|\S+/g) || []
        // var split = this.mask_profane_words(text).split(/\s+/)
        // var final_string = []
        // split.forEach((word, index) => {
        //     final_string.push(word)
        //     if(split.length-1 != index){
        //         final_string.push(' ')
        //     }
        // });
        // return final_string
    }

    mask_profane_words(string){
        if(string == null) return;
        var result_string = string
        var all_censored_phrases = this.props.app_state.censored_keyword_phrases == null ? [] : this.props.app_state.censored_keyword_phrases
        // var leetspeek = result_string.match(/\b[a-zA-Z]*[0-9@!$%^&*()_\-+=?/\\#.,';:"`~|<>]+[a-zA-Z]*\b/g) || []
        // leetspeek.forEach(phrase => {
        //     if(isNaN(phrase)) result_string = result_string.replace(phrase, phrase[0] + '?'.repeat(phrase.length - 1))
        // });
        all_censored_phrases.forEach(phrase_ => {
            const phrase = phrase_
            if(result_string.includes(phrase) && phrase.includes(' ')){
                result_string = result_string.replace(phrase, phrase[0] + '?'.repeat(phrase.length - 1))
            }
        });
        return result_string
    }

    mask_word_if_censored(word, object){
        var all_censored_phrases = this.props.app_state.censored_keyword_phrases.concat(this.props.app_state.censored_keywords_by_my_following)
        const sender = object['author']
        const sender_e5 = object['e5']
        if(this.props.app_state.post_censored_data[sender+sender_e5] != null){
            var censor_data = this.props.app_state.post_censored_data[sender+sender_e5]
            all_censored_phrases = all_censored_phrases.concat(censor_data['censored_keywords'])
        }
        
        const specific_word = word.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
        if(all_censored_phrases.includes(specific_word) || words.includes(specific_word)){
            if (word == null || word.length <= 1) return word; // nothing to mask
            return word[0] + '?'.repeat(word.length - 1);;
        }else{
            return word
        }
    }

    when_e5_link_tapped(id){
        this.props.when_e5_link_tapped(id)
    }

    longest_word_length(text) {
        return text
            .split(/\s+/) // Split by whitespace (handles multiple spaces & newlines)
            .reduce((maxLength, word) => Math.max(maxLength, word.length), 0);
    }

    render_response_if_any(_item, object){
        if(_item['focused_message_id'] == 0) return;
        // if(this.get_focused_message(object) != null) return;
        var message_items = this.get_convo_messages(object).concat(this.get_stacked_items(object))
        var item = this.get_item_in_message_array(_item['focused_message_id'], message_items)
        if(item == null) return;
        var selected_view_option = this.get_selected_item(this.state.comment_structure_tags, 'e')
        if(selected_view_option == this.props.app_state.loc['1672']/* 'comment-structure' */) return
        var size = item['size'] == null ? '11px' : item['size'];
        var font = item['font'] == null ? this.props.app_state.font : item['font']
        return(
            <div style={{'padding': '7px 15px 10px 15px','margin':'2px 5px 0px 20px', 'background-color': this.props.theme['messsage_reply_background'],'border-radius': '0px 0px 10px 10px'}}> 
                <div className="row" style={{'padding':'0px 0px 0px 10px'}}>
                    <div className="col-9" style={{'padding': '0px 0px 0px 0px', 'height':'20px' }}> 
                        <p style={{'color': this.props.theme['primary_text_color'], 'font-size': '14px', 'margin':'0px'}} onClick={()=>this.props.add_id_to_contacts(item['sender'], item, object)} >{this.get_sender_title_text(item, object)}</p>
                    </div>
                    <div className="col-3" style={{'padding': '0px 15px 0px 0px','height':'20px'}}>
                        <p style={{'color': this.props.theme['secondary_text_color'], 'font-size': '9px', 'margin': '3px 0px 0px 0px'}} className="text-end">{this.get_time_difference(item['time'], object)}</p>
                    </div>
                </div>
                <p style={{'font-size': size,'color': this.props.theme['secondary_text_color'],'margin': '0px 0px 0px 0px','font-family': font,'text-decoration': 'none', 'white-space': 'pre-line'}}>{this.truncate(item['message'], 53)}</p>

                {/* {this.render_award_object_if_any(_item)} */}
                {this.get_then_render_my_awards(item, object)}
            </div>
        )
    }

    render_award_object_if_any(item){
        if(item['award_tier'] != null && item['award_tier'] != ''){
            return(
                <div style={{}}>
                    <p style={{'margin': '0px 0px 0px 0px', 'font-size': '8px'}}>{item['award_tier']['label']['title']}</p>
                </div>
            )
        }
    }

    get_then_render_my_awards(item, object){
        var message_items = this.get_convo_messages(object).concat(this.get_stacked_items(object))
        var award_obj = {}
        message_items.forEach(message => {
            if(message['focused_message_id'] == item['message_id']){
                if(message['award_tier'] != null && message['award_tier'] != ''){
                    if(award_obj[message['award_tier']['label']['title']] == null){
                       award_obj[message['award_tier']['label']['title']] = 0
                    }
                    award_obj[message['award_tier']['label']['title']]++
                }
            }
        });
        if(Object.keys(award_obj).length > 0){
            var text = ''
            for(const award in award_obj){
                if(award_obj.hasOwnProperty(award)){
                    if(text != ''){
                        text = text + ' '
                    }
                    if(award_obj[award] > 1){
                        text = `${text}${award}x${award_obj[award]}`
                    }else{
                        text = `${text}${award}`
                    }
                }
            }
            var font = item['font'] == null ? this.props.app_state.font : item['font']
            return(
                <div>
                    <p style={{'color': this.props.theme['secondary_text_color'],'margin': '0px 0px 0px 0px','font-family': font,'text-decoration': 'none', 'white-space': 'pre-line', 'font-size': '8px'}}>{text}</p>
                </div>
            )
        }
    }

    get_item_in_message_array(message_id, object_array){
        var object = object_array.find(x => x['message_id'] === message_id);
        return object
    }

    is_sender_in_blocked_accounts(item, object){
        var value = false
        var blocked_account_obj = this.get_all_sorted_objects(this.props.app_state.blocked_accounts)
        var blocked_accounts = []
        blocked_account_obj.forEach(account => {
            if(!blocked_accounts.includes(account['id'])){
                blocked_accounts.push(account['id'])
            }
        });

        const sender = object['author']
        const sender_e5 = object['e5']
        if(this.props.app_state.post_censored_data[sender+sender_e5] != null){
            var censor_data = this.props.app_state.post_censored_data[sender+sender_e5]
            blocked_accounts = blocked_accounts.concat(censor_data['blocked_contacts'])
        }

        if(blocked_accounts.includes(item['sender'])){
            value = true
        }
        if(this.props.app_state.blocked_accounts_data.includes(item['sender']+item['sender_e5'])){
            value = true;
        }
        if(this.state.visible_hidden_messages.includes(item['message_id'])){
            value = false
        }

        return value
    }

    render_images_if_any(item){
        if(item.type == 'image'){
            return(
                <div>
                    {this.render_detail_item('9',item['image-data'])}
                </div>
            )
        }
    }

    render_pdfs_if_any(item){
        if(item.type == 'image' && item['pdf-data'] != null && item['pdf-data'].length > 0){
            return(
                <div>
                    <div style={{height:5}}/>
                    {this.render_pdfs_part(item['pdf-data'])}
                    <div style={{height:5}}/>
                </div>
            )
        }
    }

    render_markdown_in_message_if_any(item){
        if(item['markdown'] != null && item['markdown'] != ''){
            return(
                <div>
                    <div style={{height:5}}/>
                    {this.render_detail_item('13', {'source':item['markdown']})}
                </div>
            )
        }
    }

    get_sender_title_text(item, object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        if(item['sender'] == this.props.app_state.user_account_id[item['sender_e5']]){
            return this.props.app_state.loc['1694']/* 'You' */
        }else{
            var alias = (this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[item['sender']] == null ? item['sender'] : this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[item['sender']])
            if(object['event'].returnValues.p3 == item['sender']){
                alias = alias+' • '+this.props.app_state.loc['2064c']/* 'Creator' */
            }
            return alias
        }
    }

    format_message(message){
        if(message == ''){
            return '...'
        }
        return message
    }

    get_convo_messages(object){
        const chain_messages = this.props.app_state.object_messages[object['e5_id']] == null ? [] : this.props.app_state.object_messages[object['e5_id']]
        const socket_messages = this.props.app_state.socket_object_messages[object['e5_id']] == null ? [] : this.props.app_state.socket_object_messages[object['e5_id']]
        const all_messages = this.sortByAttributeDescending(chain_messages.concat(socket_messages), 'time')
        
        return this.inject_translations_if_any(this.filter_messages_for_blocked_accounts(all_messages))
    }

    inject_translations_if_any(all_messages){
        const new_all_messages = []

        for(var i=0; i<all_messages.length; i++){
            const message = all_messages[i]
            const e5_id = message['id']+message['message_id'];

            if(this.props.app_state.translation_data[e5_id] != null){
                message.message = this.props.app_state.translation_data[e5_id].message || message.message;

                message.markdown = this.props.app_state.translation_data[e5_id].markdown || message.markdown;
            }
            new_all_messages.push(message)
        }

        return new_all_messages
    }

    filter_messages_for_blocked_accounts(objects){
        var blocked_account_obj = this.get_all_sorted_objects(this.props.app_state.blocked_accounts)
        var blocked_accounts = []
        blocked_account_obj.forEach(account => {
            var e5_id = account['id']+account['e5']
            if(!blocked_accounts.includes(e5_id)){
                blocked_accounts.push(e5_id)
            }
        });
        var filtered_objects = [];
        objects.forEach(object => {
            var e5_id = object['sender']+object['e5']
            if(!blocked_accounts.includes(e5_id)){
                filtered_objects.push(object)
            }
        })

        if(this.props.app_state.masked_content == 'hide'){
            return filtered_objects
        }
        return objects;
    }

    get_stacked_items(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        var convo_id = object['id']

        var stack = this.props.app_state.stack_items
        var stacked_items = []
        for(var i=0; i<stack.length; i++){
            if(stack[i].type == this.props.app_state.loc['1502']/* 'storefront-messages' */){
                for(var e=0; e<stack[i].messages_to_deliver.length; e++){
                    var message_obj = stack[i].messages_to_deliver[e]
                    if(message_obj['id'] == convo_id){
                        stacked_items.push(message_obj)
                    }
                }
            }
        }
        return stacked_items
    }

    get_focused_message_replies(object){
        var focused_message = this.get_focused_message(object)
        var all_messages = this.get_convo_messages(object).concat(this.get_stacked_items(object))
        var replies = []
        for(var i=0; i<all_messages.length; i++){
            if(all_messages[i]['focused_message_id'] != null && focused_message['message_id'] != null &&  all_messages[i]['focused_message_id'] == focused_message['message_id']){
                replies.push(all_messages[i])
            }
        }
        return replies
    }

    get_message_replies(item, object){
        var all_messages = this.get_convo_messages(object).concat(this.get_stacked_items(object))
        var replies = []
        for(var i=0; i<all_messages.length; i++){
            if(all_messages[i]['focused_message_id'] != null && item['message_id'] != null &&  all_messages[i]['focused_message_id'] == item['message_id']){
                replies.push(all_messages[i])
            }
        }
        return replies
    }

    get_focused_message(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        return this.state.focused_message[object['id']]
    }





    render_image_picker(){
        return(
            <div>
                <div style={{'position': 'relative', 'width':45, 'height':45, 'padding':'0px 0px 0px 0px'}}>
                    <img src={this.props.app_state.static_assets['e5_empty_icon3']} style={{height:45, width:'auto', 'z-index':'1' ,'position': 'absolute'}} />
                    <input style={{height:30, width:40, opacity:0, 'z-index':'2' ,'position': 'absolute', 'margin':'5px 0px 0px 0px'}} id="upload" type="file" accept ="image/*" onChange ={this.when_image_gif_picked.bind(this)} />
                </div>
            </div>
        )
    }

    /* called when images have been picked from picker */
    when_image_gif_picked = (e) => {
        if(e.target.files && e.target.files[0]){
            for(var i = 0; i < e.target.files.length; i++){ 
                let reader = new FileReader();
                reader.onload = function(ev){
                    var image = ev.target.result
                    this.add_image_to_stack(image)
                }.bind(this);
                reader.readAsDataURL(e.target.files[i]);
            }
            // var image = e.target.files.length == 1 ? 'image has' : 'images have';
            // this.props.notify('Your selected '+e.target.files.length+image+' been staged.',500);
        }
    }

    when_entered_text_input_field_changed(text){
        if(text.length > this.props.app_state.max_input_text_length){
            var object =  this.get_item_in_array(this.get_storefront_items(), this.props.selected_storefront_item);
            this.show_add_comment_bottomsheet(object)
        }else{
            this.setState({entered_text: text})
        }
    }

    add_message_to_stack(object){
        var message = this.state.entered_text.trim()
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        var message_id = Date.now()
        var focused_message_id = this.get_focused_message(object) != null ? this.get_focused_message(object)['message_id'] : 0

        var setting = this.get_selected_item2(object['ipfs'].chatroom_enabled_tags_object, 'e')

        if(this.props.app_state.user_account_id[this.props.app_state.selected_e5] == null || this.props.app_state.user_account_id[this.props.app_state.selected_e5] == 1){
            var e5_to_use = ''
            Object.keys(this.props.app_state.user_account_id).forEach(account_e5 => {
                if(this.props.app_state.user_account_id[account_e5] != null && this.props.app_state.user_account_id[account_e5] != 1 && e5_to_use == ''){
                    e5_to_use = account_e5
                }
            });
            if(e5_to_use != ''){
                this.props.show_dialog_bottomsheet({'object':object}, 'request_switch_to_another_e5')
                return;
            }
        }

        if(message == ''){
            this.props.notify(this.props.app_state.loc['1695']/* 'Type something first.' */, 1600)
        }
        else if(this.props.app_state.user_account_id[this.props.app_state.selected_e5] == 1){
            this.props.notify(this.props.app_state.loc['1696']/* 'You need to make at least 1 transaction to participate.' */, 4200)
        }
        else if(setting == 2/* 'disabled' */){
            this.props.notify(this.props.app_state.loc['2642']/* 'The activity section has been disabled.' */, 5200)
        }
        else{
            const my_country =  this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address] != null ? this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address].my_original_country : this.props.app_state.device_country;

            const my_city = this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address] != null ? this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address].my_original_city : this.props.app_state.device_city;

            var tx = {'id':object['id'], type:'message', entered_indexing_tags:['send', 'message'], 'message':message, 'sender':this.props.app_state.user_account_id[this.props.app_state.selected_e5], 'time':Date.now()/1000, 'message_id':message_id, 'focused_message_id':focused_message_id, 'e5':object['e5'], 'sender_e5':this.props.app_state.selected_e5, 'lan':this.props.app_state.device_language, 'markdown':'', my_country, my_city}

            this.props.add_storefront_message_to_stack_object(tx)

            this.setState({entered_text:'', text_input_field_height: 30})
            this.message_input.setState({set_text: ''})
            // this.props.notify(this.props.app_state.loc['1697']/* 'Message added to stack' */, 1600)
            
            if (this.messagesEnd.current){
                this.messagesEnd.current?.scrollIntoView({ behavior: 'smooth' })
            }

            if(this.get_focused_message(object) != null){
                this.unfocus_message(object)
            }
        }
    }

    add_image_to_stack(image){
        var object = this.get_storefront_items()[this.props.selected_storefront_item]
        if(this.props.app_state.user_account_id[object['e5']] == 1){
            this.props.notify('you need to make at least 1 transaction to participate', 1200)
            return
        }
        var message_id = Date.now()
        var focused_message_id = this.get_focused_message() != null ? this.get_focused_message()['message_id'] : 0
        var message = this.state.entered_text.trim()
        var tx = {'id':object['id'], type:'image', 'message': message, entered_indexing_tags:['send', 'image'], 'image-data':{'images':[image],'pos':0}, 'sender':this.props.app_state.user_account_id[object['e5']],'time':Date.now()/1000, 'message_id':message_id, 'focused_message_id':focused_message_id, 'e5':object['e5']}

        this.props.add_storefront_message_to_stack_object(tx)

        this.setState({entered_text:''})
        this.props.notify('message added to stack', 600)

        if (this.messagesEnd.current){
            this.messagesEnd.current?.scrollIntoView({ behavior: 'smooth' })
        }
    }


    render_focus_list(object){
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]
        var items = this.state.focused_message['tree'][object['id']]

        if(items != null && items.length > 0){
            return(
                <div style={{'margin':'0px 0px 0px 5px','padding': '5px 0px 0px 0px', width: '97%', 'background-color': 'transparent'}}>
                    <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '13px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                        {items.map((item, index) => (
                            <li style={{'display': 'inline-block', 'margin': '5px 5px 5px 5px', '-ms-overflow-style': 'none'}} onClick={() => this.when_focus_chain_item_clicked(item, index, object)}>
                                {this.render_detail_item('3', {'title':this.get_sender_title_text(item, object), 'details':this.shorten_message_item(this.format_message(item['message'], object), object), 'size':'s'})}
                            </li>
                        ))}
                    </ul>
                </div>
            )
        }
    }


    shorten_message_item(message){
        var return_val = message
        if(message.length > 10){
            return_val = message.substring(0, 10).concat('...');
        }
        return return_val
    }


    when_focus_chain_item_clicked(item, pos, object){
        var clone = JSON.parse(JSON.stringify(this.state.focused_message))
        // var object = this.get_storefront_items()[this.props.selected_storefront_item]

        var new_array = []
        for(var i=0; i<=pos; i++){
            new_array.push(clone['tree'][object['id']][i])
        }
        clone[object['id']] = item
        clone['tree'][object['id']] = new_array
        
        this.setState({focused_message: clone})
    }





    render_all_comments(object, middle){
        var sorted_messages_in_tree = this.get_message_replies_in_sorted_object(object)
        const items = sorted_messages_in_tree.children.map((item, index) => {
            return item
        })
        return(
            <div style={{/* 'display': 'flex', 'flex-direction': 'column-reverse' */}}>
                <Virtuoso
                    ref={(el) => (this.virtuoso_list = el)}
                    style={{ height: middle }}
                    initialTopMostItemIndex={0}
                    totalCount={items.length}
                    itemContent={(index) => {
                        const item = items[index]
                        return (
                            <div>
                                <AnimatePresence initial={true} mode="popLayout">
                                    <motion.div key={item['message_id']} initial={{ opacity: 0, scale:0.95 }} animate={{ opacity: 1, scale:1 }} exit={{ opacity: 0, scale:0.95 }}  transition={{ duration: 0.3 }} style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                        <div>
                                            {this.render_main_comment(item, 0, object)}
                                            <div style={{height:3}}/>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        );
                    }}
                />
                {/* {sorted_messages_in_tree.children.map((item, index) => (
                    <li style={{'padding': '1px 5px 0px 5px'}} onClick={()=>console.log()}>
                        <div>
                            {this.render_main_comment(item, 0, object)}
                            <div style={{height:3}}/>
                        </div>
                    </li>
                ))}     */}
            </div>
        )
    }

    render_main_comment(comment, depth, object){
        return(
            <div>
                <div style={{'padding': '1px 0px 0px 0px'}} onClick={()=> this.when_message_item_clicked(comment.data.message, object)}>
                    {this.render_message_as_focused_if_so(comment.data.message, object)}
                </div>

                {this.render_message_children(comment, depth, object)}
            </div>
        )
    }

    render_message_children(comment, depth, object){
        var padding = depth > 4 ? '0px 0px 0px 5px' : '0px 0px 0px 20px'
        if(this.state.hidden_message_children_array.includes(comment.data.message['message_id'])){
            return(
                <div style={{'display': 'flex','flex-direction': 'row','margin':'0px 0px 0px 0px'}}>
                    <div style={{width:'100%'}}>
                        <ul style={{ 'padding': padding, 'listStyle':'none'}}>
                            {comment.children.map((item, index) => (
                                <li style={{'padding': '4px 0px 0px 0px'}}>
                                    <div>
                                        {this.render_main_comment(item, depth+1, object)}
                                        <div style={{height:3}}/>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }
    }

    when_message_item_clicked(message){
        var clone = this.state.hidden_message_children_array.slice();
        
        if(clone.includes(message['message_id'])){
            var index = clone.indexOf(message['message_id']);
            if(index > -1){
                clone.splice(index, 1);
            }
        }else{
            clone.push(message['message_id'])
        }

        this.setState({hidden_message_children_array:clone})
    }

    get_message_replies_in_sorted_object(object){
        var messages = this.get_convo_messages(object).concat(this.get_stacked_items(object))
        var data = []
        messages.forEach(message => {
            data.push({ index : message['message_id'], sort : message['time'], parent : message['focused_message_id'], message: message })
        });
        var tree = toTree(data);
        return tree;
    }







    get_selected_item(object, option){
        var selected_item = object[option][2][0]
        var picked_item = object[option][1][selected_item];
        return picked_item
    }

    get_selected_item2(object, option){
        return object[option][2][0]
    }

    /* renders the specific element in the post or detail object */
    render_detail_item(item_id, object_data){
        var size = this.props.screensize
        var width = size == 'm' ? this.props.app_state.width/2 : this.props.app_state.width
        var uploaded_data = {}
        if(item_id == '3' || item_id == '7' || item_id == '8'|| item_id == '9' || item_id == '11' || item_id == '12' || item_id == '13' || item_id == '14' || item_id == '2')uploaded_data = this.props.app_state.uploaded_data

        var censor_list = this.props.app_state.censored_keyword_phrases.concat(this.props.app_state.censored_keywords_by_my_following)

        var rating_denomination = this.props.app_state.rating_denomination == this.props.app_state.loc['1593hj']/* percentage */ ? 'percentage' : 'score'
        return(
            <div>
                <ViewGroups token_name_thumbnail_directory={this.props.app_state?.token_name_thumbnail_directory} e5s={this.props.app_state?.e5s} show_account_details={this.props.show_account_details.bind(this)}  show_view_iframe_link_bottomsheet={this.props.show_view_iframe_link_bottomsheet.bind(this)} uploaded_data={uploaded_data} graph_type={this.props.app_state.graph_type} font={this.props.app_state.font} item_id={item_id} object_data={object_data} theme={this.props.theme} width={width} show_images={this.props.show_images.bind(this)} when_e5_link_tapped={this.props.when_e5_link_tapped.bind(this)} censored_keyword_phrases={censor_list} select_deselect_tag={this.props.select_deselect_tag.bind(this)} rating_denomination={rating_denomination}
                
                />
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

    format_proportion(proportion){
        return ((proportion/10**18) * 100)+'%';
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

    format_account_balance_figure_minimized(amount){
        if(amount == null){
            amount = 0;
        }
        if(amount < 1_000_000){
            return number_with_commas(amount.toString())
        }else{
            var power = amount.toString().length - 6
            return number_with_commas(amount.toString().substring(0, 6)) +'e'+power
        }
        
    }





}




export default StorefrontDetailsSection;