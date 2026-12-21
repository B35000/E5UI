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

import { SwipeableList, SwipeableListItem } from '@sandstreamdev/react-swipeable-list';
import '@sandstreamdev/react-swipeable-list/dist/styles.css';
import Linkify from "linkify-react";

import Reorder, { reorder, reorderImmutable, reorderFromTo, reorderFromToImmutable } from 'react-reorder';
import tags from './../components/tags';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import { motion, AnimatePresence } from "framer-motion";

import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

import words from 'profane-words'
import * as naughtyWords from 'naughty-words';
import { ViewPager, Frame, Track, View } from 'react-view-pager'
import { Virtuoso } from "react-virtuoso";
import { VList } from "virtua";

var bigInt = require("big-integer");

function bgN(number, power) {
  return bigInt((number+"e"+power)).toString();
}

function start_and_end(str) {
  if (str.length > 13) {
    return str.substr(0, 6) + '...' + str.substr(str.length-6, str.length);
  }
  return str;
}

function number_with_commas(x) {
    if(x == null) x = '';
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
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

class AudioDetailSection extends Component {
    
    state = {
        selected: 0, navigate_view_post_list_detail_tags_object: this.get_navigate_view_post_list_detail_tags_object_tags(), focused_message:{'tree':{}}, comment_structure_tags: this.get_comment_structure_tags(), hidden_message_children_array:[], get_navigate_playlist_details_tags_object_tags: this.get_navigate_playlist_details_tags_object_tags(),
        screen_width:0, visible_hidden_messages:[], selected_rating_group_filter:{}, selected_chart_song:{}, time_chart_tags_object:this.time_chart_tags_object(), startIndex: 100000
    };

    time_chart_tags_object(){
        return{
            'i':{
                active:'e', 
            },
            'e':[
                ['xor','',0], ['e','1h','24h', '7d', '30d', '6mo', this.props.app_state.loc['1416']/* 'all-time' */], [6]
            ],
        };
    }

    reset_tags(){
        this.setState({navigate_view_post_list_detail_tags_object: this.get_navigate_view_post_list_detail_tags_object_tags()})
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

    componentDidMount(){
        this.interval = setInterval(() => this.check_for_new_responses_and_messages(), this.props.app_state.details_section_syncy_time);
        this.setState({screen_width: this.screen.current.offsetWidth})
        // setTimeout(() => this.virtuoso_list?.scrollToIndex(this.get_message_count() - 1, { align: "end", smooth: false, }), 50);
        setTimeout(() => this.virtuoso_list?.scrollToIndex({ index: "LAST", align: "end" }), 50);
    }

    componentWillUnmount() {
        clearInterval(this.interval);
    }

    check_for_new_responses_and_messages() {
        if(this.props.selected_audio_item != null){
            var object = this.is_object_playlist() ? this.get_item_in_playlists(this.get_audio_items(), this.props.selected_audio_item) : this.get_item_in_array(this.get_audio_items(), this.props.selected_audio_item);

            if(object == null || object['ipfs'] == null) return;
            this.perform_fetch_work(object)
        }
    }

    perform_fetch_work(object){
        const active = this.state.navigate_view_post_list_detail_tags_object['i'].active
        const selected_item = this.get_selected_item(this.state.navigate_view_post_list_detail_tags_object, active)

        if(selected_item == this.props.app_state.loc['a2527a']/* 'comments' */){
            this.props.get_objects_messages(object['id'],  object['e5'])
        }
        else if(active == this.props.app_state.loc['2514']/* awards */){
           this.props.get_post_award_data(object['id'], object['e5'])
        }
        else if(active == this.props.app_state.loc['2028']/* 'metadata' */){
            this.props.start_object_file_viewcount_fetch(object, 'audio')
        }
    }

    get_navigate_view_post_list_detail_tags_object_tags(){
        return{
          'i':{
              active:'e', 
          },
          'e':[
              ['xor','',0], ['e',this.props.app_state.loc['2028']/* 'metadata' */, this.props.app_state.loc['a2527d']/* 'media' */, this.props.app_state.loc['a2527bf']/* discography */,this.props.app_state.loc['2514']/* awards */,this.props.app_state.loc['a2527a']/* 'comments' */, this.props.app_state.loc['a2527bh']/* 'similar 📑' */],[1]
          ],
        }
    }

    get_navigate_playlist_details_tags_object_tags(){
        return{
          'i':{
              active:'e', 
          },
          'e':[
              ['xor','',0], ['e',this.props.app_state.loc['2028']/* 'metadata' */, this.props.app_state.loc['a2527d']/* 'media' */],[1]
          ],
        }
    }




    

    render(){
        return(
            <div ref={this.screen}>
                {this.render_posts_list_detail()}
            </div>
        )
    }

    is_object_playlist(object){
        if(object == null) return false
        return object['ipfs'] == null
    }

    render_posts_list_detail(){
        var object = this.is_object_playlist() ? this.get_item_in_playlists(this.get_audio_items(), this.props.selected_audio_item) : this.get_item_in_array(this.get_audio_items(), this.props.selected_audio_item);
        if(object == null || (this.is_object_playlist() == false && object['ipfs'] == null)){
            return(
                <div>
                    {this.render_empty_detail_object()}
                </div>
            )
        }
        else if(this.is_object_playlist(object)){
            return(
                <div>
                    {this.render_playlist_details_section(object)}
                    <div style={{ width:'100%','padding':'0px 0px 0px 0px','margin':'0px 0px 0px 0px', 'max-width':'470px'}}>
                        <Tags ref={c => this.bottom_tags = c} font={this.props.app_state.font} page_tags_object={this.state.get_navigate_playlist_details_tags_object_tags} tag_size={'l'} when_tags_updated={this.when_get_navigate_playlist_details_tags_object_tags_updated.bind(this)} theme={this.props.theme}/>
                    </div>
                </div>
            )
        }
        else{
            return(
                <div>
                    {this.render_post_details_section(object)}
                    <div style={{ width:'100%','padding':'0px 0px 0px 0px','margin':'0px 0px 0px 0px', 'max-width':'470px'}}>
                        <Tags ref={c => this.bottom_tags = c} font={this.props.app_state.font} page_tags_object={this.state.navigate_view_post_list_detail_tags_object} tag_size={'l'} when_tags_updated={this.when_navigate_view_post_list_detail_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    </div>
                </div>
            )
        }
    }

    render_empty_detail_object(){
        var background_color = this.props.theme['card_background_color']
        var he = this.props.height
        return(
            <div>
                <div style={{height:he, 'background-color': 'transparent', 'border-radius': '15px','padding':'10px 5px 5px 10px','display': 'flex', 'align-items':'center','justify-content':'center','margin':'0px 0px 10px 0px'}}>
                    <img alt="" src={this.props.app_state.theme['letter']} style={{height:70 ,width:'auto'}} />
                </div>
            </div>
        )
    }

    when_navigate_view_post_list_detail_tags_object_updated(tag_obj){
        this.setState({navigate_view_post_list_detail_tags_object: tag_obj})
        var me = this;
        setTimeout(function() {
            me.check_for_new_responses_and_messages()
        }, (1 * 300));
    }

    when_get_navigate_playlist_details_tags_object_tags_updated(tag_obj){
        this.setState({get_navigate_playlist_details_tags_object_tags: tag_obj})
    }

    get_item_in_array(object_array, id){
        var object = object_array.find(x => x['e5_id'] === id);
        return object
    }

    get_item_in_playlists(object_array, id){
        var object = object_array.find(x => x['id'] === id);
        return object
    }

    render_post_details_section(object){
        var selected_item = this.get_selected_item(this.state.navigate_view_post_list_detail_tags_object, this.state.navigate_view_post_list_detail_tags_object['i'].active)
        
        if(object == null){
            return(
                <div>
                    {this.render_empty_detail_object()}
                </div>
            )
        }

        // if(this.props.screensize != 'l'){
        //     return this.render_post_list_group_if_touch_screen(object)
        // }

        if(selected_item == this.props.app_state.loc['2028']/*  'metadata' */){
            return(
                <div>
                    {this.render_post_main_details_section(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['a2527a']/* 'comments' */){
            return(
                <div>
                    {this.render_post_responses(object)}
                </div>
            )  
        }
        else if(selected_item == this.props.app_state.loc['2514']/* 'awards' */){
            return(
                <div>
                    {this.render_post_awards(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['a2527d']/* 'media' */){
            return(
                <div>
                    {this.render_audio_songs(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['a2527bf']/* discography */){
            return(
                <div>
                    {this.render_author_discography_section(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['a2527bh']/* 'similar' */){
            return(
                <div>
                    {this.render_similar_audioposts_section(object)}
                </div>
            )
        }
    }

    render_post_list_group_if_touch_screen(object){
        var pos = this.state.navigate_view_post_list_detail_tags_object['e'][2][0] - 1
        const handle_change = (value) => {
            const tag_name = this.state.navigate_view_post_list_detail_tags_object['e'][1][value+1]
            const current_tag_group = this.state.navigate_view_post_list_detail_tags_object['i'].active 
            const first_tag = this.state.navigate_view_post_list_detail_tags_object[current_tag_group][1][0]
            
            const clone = structuredClone(this.state.navigate_view_post_list_detail_tags_object)
            const tag_object_clone = this.bottom_tags.when_tag_button_clicked(0, first_tag, true, clone)
            const tag_object_clone2 = this.bottom_tags.when_tag_button_clicked(value+1, tag_name, true, tag_object_clone)
            var me = this;
            setTimeout(function() {
                me.setState({navigate_view_post_list_detail_tags_object: tag_object_clone2})
            }, (1 * 200));
        }
        return(
            <div>
                <ViewPager tag="main">
                    <Frame className="frame">
                        <Track ref={c => this.track = c} viewsToShow={1} currentView={pos} onViewChange={(e) => handle_change(parseInt(e))} className="track">
                            <View className="view">
                                <div>
                                    {this.render_post_main_details_section(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_post_responses(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_post_awards(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_audio_songs(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_author_discography_section(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_similar_audioposts_section(object)}
                                </div>
                            </View>
                        </Track>
                    </Frame>
                </ViewPager>
            </div>
        )
        
    }

    render_playlist_details_section(object){
        var selected_item = this.get_selected_item(this.state.get_navigate_playlist_details_tags_object_tags, this.state.get_navigate_playlist_details_tags_object_tags['i'].active)
        
        if(object == null){
            return(
                <div>
                    {this.render_empty_detail_object()}
                </div>
            )
        }

        // if(this.props.screensize != 'l'){
        //     return this.render_post_list_group_if_touch_screen2(object)
        // }
        if(selected_item ==this.props.app_state.loc['2028']/*  'metadata' */){
            return(
                <div>
                    {this.render_playlist_main_details_section(object)}
                </div>
            )
        }
        else if(selected_item == this.props.app_state.loc['a2527d']/* 'media' */){
            return(
                <div>
                    {this.render_playlist_songs(object)}
                </div>
            )
        }
    }

    render_post_list_group_if_touch_screen2(object){
        var pos = this.state.get_navigate_playlist_details_tags_object_tags['e'][2][0] - 1
        const handle_change = (value) => {
            const tag_name = this.state.get_navigate_playlist_details_tags_object_tags['e'][1][value+1]
            const current_tag_group = this.state.get_navigate_playlist_details_tags_object_tags['i'].active 
            const first_tag = this.state.get_navigate_playlist_details_tags_object_tags[current_tag_group][1][0]
            
            const clone = structuredClone(this.state.get_navigate_playlist_details_tags_object_tags)
            const tag_object_clone = this.bottom_tags.when_tag_button_clicked(0, first_tag, true, clone)
            const tag_object_clone2 = this.bottom_tags.when_tag_button_clicked(value+1, tag_name, true, tag_object_clone)
            var me = this;
            setTimeout(function() {
                me.setState({get_navigate_playlist_details_tags_object_tags: tag_object_clone2})
            }, (1 * 200));
        }
        return(
            <div>
                <ViewPager tag="main">
                    <Frame className="frame">
                        <Track ref={c => this.track = c} viewsToShow={1} currentView={pos} onViewChange={(e) => handle_change(parseInt(e))} className="track">
                            <View className="view">
                                <div>
                                    {this.render_playlist_main_details_section(object)}
                                </div>
                            </View>
                            <View className="view">
                                <div>
                                    {this.render_playlist_songs(object)}
                                </div>
                            </View>
                        </Track>
                    </Frame>
                </ViewPager>
            </div>
        )
        
    }







    render_post_main_details_section(object){
        var background_color = this.props.theme['card_background_color']
        var he = this.props.height-50
        var size = this.props.screensize
        var item = this.get_post_details_data(object)
        var items = object['ipfs'] == null ? [] : object['ipfs'].entered_objects
        return(
            <div style={{'background-color': background_color, 'border-radius': '15px','margin':'5px 10px 2px 10px', 'padding':'0px 15px 0px 15px'}}>
                <div style={{ 'overflow-y': 'auto', 'overflow-x': 'hidden', height: he, padding:'0px 0px 0px 0px'}}>
                    {this.render_detail_item('7', item['banner-icon'])}
                    {this.render_detail_item('1', item['tags'])}
                    <div style={{height: 10}}/>
                    <div onClick={() => this.copy_id_to_clipboard(object)}>
                        {this.render_detail_item('3', item['id'])}
                    </div>
                    <div style={{height: 10}}/>
                    {this.render_object_views(object)}
                    {this.render_block_pin_repost_buttons(object)}
                    
                    {this.render_sream_and_view_count_if_any(object)}
                    {this.show_moderator_note_if_any(object)}
                    {this.render_post_state(object)}
                    {this.render_ratings_if_any(object)}
                    {this.render_detail_item('3', item['genre'])}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', item['year'])}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', item['author'])}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', item['copyright'])}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', item['comment'])}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', item['listing_type'])}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', item['purchase_recipient'])}
                    <div style={{height: 10}}/>

                    <div onClick={() => this.add_to_contacts2(object)}>
                        {this.render_detail_item('3', {'title':''+this.get_senders_name(object['event'].returnValues.p5, object), 'details':this.props.app_state.loc['a2527g']/* 'Poster' */, 'size':'l'})}
                    </div>
                    <div style={{height: 10}}/>

                    {this.render_taken_down_message_if_post_is_down(object)}
                    {this.render_message_if_blocked_by_sender(object)}
                    {this.render_comment_section_disabled(object)}
                    
                    <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 0px 5px 0px','border-radius': '8px' }}>
                        {this.render_detail_item('2', item['age'])}
                    </div>
                    {this.render_detail_item('0')}
                    {this.render_item_data(items, object)}
                    {this.render_item_images(object)}
                    {this.render_pdf_files_if_any(object)}
                    {this.render_zip_files_if_any(object)}
                    
                    <div style={{height: 10}}/>
                    {this.render_markdown_if_any(object)}
                    
                    {this.render_edit_object_button(object)}
                    <div style={{height: 10}}/>


                    {/* {this.render_detail_item('3', item['reply_count'])}
                    <div style={{height: 10}}/>

                    {this.render_detail_item('3', item['award_count'])}
                    <div style={{height: 10}}/> */}

                    {this.render_album_sales_data(object, item)}

                    {this.render_discography(object)}

                    {/* {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['a2527x']'Download Audiopost.' , 'details':this.props.app_state.loc['a2527y'] 'Download all the tracks in the audiopost for faster load times.' })}
                    <div style={{height:10}}/>
                    <div onClick={()=> this.download_album(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527x'] 'Download Audiopost.' , 'action':''},)}
                    </div> */}


                    {this.render_stream_charts_if_exists(object)}


                    {/* {this.render_repost_audiopost_ui(object)} */}

                    {this.render_play_media_button(object)}

                    {this.render_hide_audiopost_button(object)}

                    {this.render_award_button(object)}

                    {/* {this.render_pin_post_button(object)} */}

                    {/* {this.render_follow_unfollow_author_button(object)} */}

                    {this.render_buy_album_button(object)}

                    {/* {this.render_block_post_button(object)} */}

                    {this.render_similar_audioposts(object)}
                    
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            </div>
        )
    }

    render_block_pin_repost_buttons(object){
        return(
            <div>
                <div  style={{'display':'flex','flex-direction': 'row', 'align-items': 'center','padding': '0px 0px 0px 0px', overflow: 'auto'}}>
                    {this.render_repost_audiopost_ui(object)}
                    {this.render_block_post_button(object)}
                    {this.render_pin_post_button(object)}
                    {this.render_follow_unfollow_author_button(object)}
                </div>
                <div style={{height: 10}}/>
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
        if(this.is_post_anonymous(object)) return;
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
                    if(!this.is_post_anonymous(object)) hit_count++
                }
                else if(object['ipfs'].entered_indexing_tags.includes(keyword_target)){
                    hit_count ++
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
        if(this.is_post_anonymous(object)) return;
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
                {this.render_detail_item('15',{'rating': rating, 'rating_total':10.0, 'message':message})}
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
        if(country_item_data != null && !this.is_post_anonymous(object)){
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

    render_repost_audiopost_ui(object){
        const me = this.props.app_state.user_account_id[object['e5']] || 1
        if(object['author'] == me) return;
        
        var clone = structuredClone(this.props.app_state.posts_reposted_by_me)
        var title = this.props.app_state.loc['a2527bt']/* 'Repost Audiopost' */
        var details = this.props.app_state.loc['a2527bu']/*  Add this audiopost to your promoted list. */
        
        if(clone['audio'].includes(object['e5_id'])){
            return(
                <div >
                    <div style={{opacity:0.5, width:'auto', 'margin':'0px 3px 0px 3px'}}>
                        {this.render_detail_item('18', {'text':title, 'textsize':'12px', 'font':this.props.app_state.font, 'image':this.props.theme['repost_icon'], 'image_size':16, 'border_radius':'0px'})}
                    </div>
                </div>
            )
            // title = this.props.app_state.loc['a2527bx']/* 'Remove Repost.' */
            // details = this.props.app_state.loc['a2527by']/*  Remove this audiopost from your promoted list. */
        }

        if(this.props.app_state.is_loading_repost_and_following_data == true || (this.props.app_state.emit_record_data[object['e5_id']] != null || this.props.app_state.emit_record_data[object['e5_id']] > 0)){
            return;
        }

        var my_account = this.props.app_state.user_account_id[object['e5']]
        if(object['event'].returnValues.p5 == my_account) return;
        return(
            <div  onClick={() => this.repost_audiopost(object)}>
                <div style={{width:'auto', 'margin':'0px 3px 0px 3px'}}>
                    {this.render_detail_item('18', {'text':title, 'textsize':'12px', 'font':this.props.app_state.font, 'image':this.props.theme['repost_icon'], 'image_size':16, 'border_radius':'0px'})}
                </div>
            </div>
        )
        // return(
        //     <div>
        //         {this.render_detail_item('0')}
        //         {this.render_detail_item('3', {'size':'l', 'title':title , 'details':details })}
        //         <div style={{height:10}}/>
        //         <div onClick={()=> this.repost_audiopost(object)}>
        //             {this.render_detail_item('5', {'text':title , 'action':''},)}
        //         </div>
        //     </div>
        // )
    }

    repost_audiopost(object){
        this.props.repost_audiopost(object)
    }

    render_follow_unfollow_author_button(object){
        const me = this.props.app_state.user_account_id[object['e5']] || 1
        if(object['author'] == me) return;

        var author_id = object['event'].returnValues.p5
        var follow_id = object['e5'] + ':' + author_id
        var followed_accounts = this.props.app_state.followed_accounts

        const alpha = followed_accounts.includes(follow_id) ? 0.5 : 1.0
        return(
            <div  onClick={() => this.props.follow_unfollow_post_author(author_id, object['e5'])}>
                <div style={{width:110, 'margin':'0px 3px 0px 3px', 'opacity':alpha}}>
                    {this.render_detail_item('4', {'text':this.props.app_state.loc['a2527bn']/* '💗 Follow Author' */, 'textsize':'12px', 'font':this.props.app_state.font, 'whitespace':'nowrap'})}
                </div>
            </div>
        )

        // if(followed_accounts.includes(follow_id)){
        //     return(
        //         <div>
        //             {this.render_detail_item('0')}
        //             {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['a2527bp']/* '💔 Unfollow Post Author' */, 'details':this.props.app_state.loc['a2527bo']/* 'Stop showing posts made by this author in my following feed.' */})}
        //             <div style={{height:10}}/>
        //             <div onClick={()=> this.props.follow_unfollow_post_author(author_id, object['e5'])}>
        //                 {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527bp']/* 'Unfollow Post Author' */, 'action':''},)}
        //             </div>
        //         </div>
        //     )
        // }else{
        //     return(
        //         <div>
        //             {this.render_detail_item('0')}
        //             {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['a2527bn']/* '💗 Follow Post Author' */, 'details':this.props.app_state.loc['a2527bo']/* 'Show posts made by this author in my following feed.' */})}
        //             <div style={{height:10}}/>
        //             <div onClick={()=> this.props.follow_unfollow_post_author(author_id, object['e5']) }>
        //                 {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527bn']/* 'Follow Post Author' */, 'action':''},)}
        //             </div>
        //         </div>
        //     )
        // }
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


    play_album(object){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.props.notify(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
        }else{
            var items = this.get_songs_to_display(object)
            var item = items[0]
            this.props.play_song(item, object, this.get_audio_items(), this.is_page_my_collection_page(), false)
        }
    }

    shuffle_album(object){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.props.notify(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
        }else{
            var items = this.get_songs_to_display(object)
            var item = items[0]
            this.props.play_song(item, object, this.get_audio_items(), this.is_page_my_collection_page(), true)
        }
    }

    download_album(object){
        var items = this.get_songs_to_display(object)
        this.props.download_playlist(items)
    }









    render_playlist_main_details_section(object){
        var background_color = this.props.theme['card_background_color']
        var he = this.props.height-50
        var image = this.get_playlist_images(object)[0]
        return(
            <div style={{'background-color': background_color, 'border-radius': '15px','margin':'5px 10px 2px 10px', 'padding':'0px 10px 0px 10px'}}>
                <div style={{ 'overflow-y': 'auto', width:'100%', height: he, padding:'0px 10px 0px 10px'}}>
                    {this.render_detail_item('7', {'header':'', 'subtitle':'', 'image':image})}
                    {this.render_playlist_images(object)}

                    {this.render_detail_item('3', {'title':object['title'], 'details':object['details'], 'size':'l'})}
                    <div style={{height: 10}}/>

                    {this.render_detail_item('3', {'title':object['id'], 'details':this.props.app_state.loc['a2527h']/* 'Playlist id' */, 'size':'l'})}
                    <div style={{height: 10}}/>

                    {this.render_detail_item('3', {'details':''+(new Date(object['time'])), 'title':this.get_time_difference(Math.floor(object['time']/1000)), 'size':'l'})}
                    <div style={{height: 10}}/>

                    {this.render_detail_item('3', {'title':number_with_commas(object['songs'].length), 'details':this.props.app_state.loc['a2527j']/* 'Songs.' */, 'size':'l'})}

                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['a2527k']/* 'Delete Playlist.' */, 'details':this.props.app_state.loc['a2527l']/* 'Delete the Playlist from your feed.' */})}
                    <div style={{height:10}}/>
                    <div onClick={()=> this.delete_playlist(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527k']/* 'Delete Playlist' */, 'action':''},)}
                    </div>



                    {/* {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['a2527u']'Download Playlist.', 'details':this.props.app_state.loc['a2527v']'Download all the tracks in this playlist for faster load times.'})}
                    <div style={{height:10}}/>
                    <div onClick={()=> this.download_playlist(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527u']'Download Playlist.', 'action':''},)}
                    </div> */}



                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['a2527m']/* 'Play Playlist.' */, 'title':this.props.app_state.loc['a2527n']/* 'Play all the tracks in this playlist.' */})}
                    <div style={{height:10}}/>
                    <div className="row">
                        <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                            <div onClick={()=> this.play_playlist(object)}>
                                {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527m']/* 'Play Playlist.' */, 'action':''},)}
                            </div>
                        </div>
                        <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                            <div onClick={()=> this.shuffle_playlist(object)}>
                                {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527t']/* 'Shuffle Playlist.' */, 'action':''},)}
                            </div>
                        </div>
                    </div>
                    



                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            </div>
        )
    }

    render_playlist_images(item){
        var items = this.get_playlist_images(item)
        if(items.length == 0){
            items = [1, 2, 3]
            var background_color = this.props.theme['card_background_color']
            return(
                <div style={{'margin':'3px 0px 0px 10px','padding': '0px 0px 0px 0px', 'background-color': 'transparent', height:48}}>
                    <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                        {items.map((item, index) => (
                            <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                                <div style={{height:50, width:50, 'background-color': background_color, 'border-radius': '10px','padding':'10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                                    <div style={{'margin':'0px 0px 0px 0px'}}>
                                        <img alt="" src={this.props.app_state.theme['letter']} style={{height:20 ,width:'auto'}} />
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )
        }
        return(
            <div style={{'margin':'0px 0px 0px 5px','padding': '5px 0px 0px 0px', width: '97%', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '13px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '5px 5px 5px 5px', '-ms-overflow-style': 'none'}}>
                            <img alt="" src={this.get_image_from_file(item)} style={{height:45 ,width:45, 'border-radius': '50%'}}/>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    get_playlist_images(item){
        var images = []
        var item_songs = item['songs']
        item_songs.forEach(element => {
            images.push(element['album_art'])
        });

        if(images.length == 0){
            images.push(this.props.app_state.static_assets['music_label'])
        }
        return images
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


    delete_playlist(object){
        this.props.show_dialog_bottomsheet({'object':object, 'from':'audio_details_section3'}, 'song_options')
    }

    play_playlist(object){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.props.notify(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return
        }
        var items = object['songs']
        if(items.length == 0){
            this.props.notify(this.props.app_state.loc['a2527o']/* 'Nothing to play' */, 1200)
            return;
        }
        var item = items[0]
        this.props.play_song_in_playlist(item, object, false)
    }

    shuffle_playlist(object){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.props.notify(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
            return
        }
        var items = object['songs']
        if(items.length == 0){
            this.props.notify(this.props.app_state.loc['a2527o']/* 'Nothing to play' */, 1200)
            return;
        }
        var item = items[0]
        this.props.play_song_in_playlist(item, object, true)
    }

    download_playlist(object){
        var items = object['songs']
        if(items.length == 0){
            this.props.notify(this.props.app_state.loc['a2527w']/* 'Nothing to download' */, 1200)
            return;
        }
        this.props.download_playlist(items)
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
        var details = start_and_end(data['name'])
        var thumbnail = data['thumbnail']

        return(
            <div>
                {this.render_detail_item('8', {'details':title,'title':details, 'size':'s', 'image':thumbnail, 'border_radius':'15%'})}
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
        if(this.props.app_state.uploaded_data[ecid_obj['filetype']] == null || this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']] == null) return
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





    render_taken_down_message_if_post_is_down(object){
        if(this.is_post_taken_down_for_sender(object)){
            return(
                <div>
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2526b']/* The object has been taken down.' */, 'title':this.props.app_state.loc['2526a']/* '🔒 Taken Down' */})}
                    <div style={{height: 10}}/>
                </div>
            )
        }
    }

    is_post_taken_down_for_sender(object){
        if(object['ipfs'].get_take_down_option == null) return false
        var selected_take_down_option = this.get_selected_item2(object['ipfs'].get_take_down_option, 'e')
        if(selected_take_down_option == 1) return true
    }

    get_selected_item2(object, option){
        return object[option][2][0]
    }

    render_comment_section_disabled(object){
        if(object['ipfs'].get_disabled_comments_section == null) return;
        var comments_disabled_option = this.get_selected_item2(object['ipfs'].get_disabled_comments_section, 'e')
        if(comments_disabled_option == 1){
            return(
                <div>
                    {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['2761']/* The responses section has been disabled by the posts author.' */, 'title':this.props.app_state.loc['2760']/* '🤐 Activity Section Disabled' */})}
                    <div style={{height: 10}}/>
                </div>
            )
        }
    }


    get_senders_name(sender, object){
        // var object = this.get_mail_items()[this.props.selected_mail_item];
        if(sender == this.props.app_state.user_account_id[object['e5']]){
            return this.props.app_state.loc['1694']/* 'You' */
        }else{
            var alias = (this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender] == null ? sender : this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)[sender])
            if(this.is_post_anonymous(object)) return this.props.app_state.loc['311m']/* 'Hidden' */
            return alias
        }
    }

    is_post_anonymous(object){
        var is_anonymous = false;
        if(object['ipfs'].get_post_anonymously_tags_option != null){
            var option = this.get_selected_item2(object['ipfs'].get_post_anonymously_tags_option, 'e')
            if(option == 1){
                is_anonymous = true
            }
        }
        return is_anonymous
    }

    render_pin_post_button(object){
        const opacity = this.props.is_item_pinned(object) ? 0.5 : 1.0
        return(
            <div  onClick={() => this.when_pin_post_clicked(object)}>
                <div style={{width:'auto', opacity:opacity, 'margin':'0px 3px 0px 3px'}}>
                    {this.render_detail_item('18', {'text':this.props.app_state.loc['1306c']/* 'Pin/Unpin Audiopost' */, 'textsize':'12px', 'font':this.props.app_state.font, 'image':this.props.theme['pin_post'], 'image_size':16, 'border_radius':'0px'})}
                </div>
            </div>
        )

        // return(
        //     <div>
        //         {this.render_detail_item('0')}
        //         {this.render_detail_item('3', {'size':'l', 'details':this.props.app_state.loc['1306a']/* 'Pin the Audiopost to  your feed.' */, 'title':this.props.app_state.loc['1306b']/* 'Pin Audiopost' */})}
        //         <div style={{height:10}}/>
        //         <div onClick={()=> this.when_pin_post_clicked(object)}>
        //             {this.render_detail_item('5', {'text':this.props.app_state.loc['1306c']/* 'Pin/Unpin Audiopost' */, 'action':''},)}
        //         </div>
        //     </div>
        // )
    }

    when_pin_post_clicked(object){
        this.props.pin_audio(object)
    }


    render_item_data(items, object){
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
                                            <img alt="" src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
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

    get_audio_items(){
        return this.props.get_audio_items('')
    }

    get_post_details_data(object){
        var tags = object['ipfs'] == null ? ['Audiopost'] : [].concat(object['ipfs'].entered_indexing_tags)
        if(this.is_post_nsfw(object)){
            tags = object['ipfs'] == null ? ['Audiopost'] : ['🔞🔞🔞'].concat(object['ipfs'].entered_indexing_tags)
        }
        var title = object['ipfs'] == null ? 'Audiopost ID' : object['ipfs'].entered_title_text
        var age = object['event'] == null ? 0 : object['event'].returnValues.p7
        var time = object['event'] == null ? 0 : object['event'].returnValues.p6
        var number_of_replies = this.get_convo_messages(object).length
        var number_of_awards = this.get_post_awards(object).length
        
        var genre = object['ipfs'] == null ? 'Audiopost' :object['ipfs'].entered_genre_text
        var year = object['ipfs'] == null ? 'Audiopost' :object['ipfs'].entered_year_recorded_text
        var author = object['ipfs'] == null ? 'Audiopost' :object['ipfs'].entered_author_text
        var copyright = object['ipfs'] == null ? 'Audiopost' :object['ipfs'].entered_copyright_text
        var comment = object['ipfs'] == null ? 'Audiopost' :object['ipfs'].entered_comment_text
        var listing_type = object['ipfs'] == null ? 'Audiopost' :this.get_selected_item(object['ipfs'].get_listing_type_tags_option, 'e')
        var default_image = this.props.app_state.static_assets['music_label']
        var image = object['ipfs'] == null ? default_image :object['ipfs'].album_art
        var purchase_recipient = object['ipfs'] == null ? '000' :object['ipfs'].purchase_recipient

        var number = this.is_post_anonymous(object) ? '???,???,???' : number_with_commas(age)
        var relativepower = this.is_post_anonymous(object) ? '???' : this.get_time_difference(time)
        var objectid = this.is_post_anonymous(object) ? '???' : number_with_commas(object['id'])

        const is_socket_job = object['ipfs'].get_chain_or_indexer_job_object != null ? this.get_selected_item2(object['ipfs'].get_chain_or_indexer_job_object, 'e') == 1 : false

        const title_image = is_socket_job == true ? (this.props.app_state.nitro_album_art[object['event']['nitro_e5_id']] == null ? this.props.app_state.static_assets['empty_image'] : this.props.app_state.nitro_album_art[object['event']['nitro_e5_id']]) : this.props.app_state.e5s[object['e5']].e5_img
        
        const id_footer = object['ipfs'].get_object_delisted_setting_tags_option != null && this.get_selected_item2(object['ipfs'].get_object_delisted_setting_tags_option, 'e') == 1 ? this.props.app_state.loc['a2527cp']/* '🔗 delisted' */ : null
        return {
            'tags':{'active_tags':tags, 'index_option':'indexed',   'selected_tags':this.props.app_state.explore_section_tags,'when_tapped':'select_deselect_tag'},
            'id':{'title':'• '+objectid, 'details':title, 'size':'l', 'title_image':title_image, 'border_radius':'0%', 'text_image_border_radius':'6px', 'footer':id_footer },
            'age':{'style':'l', 'title':this.props.app_state.loc['1744']/* 'Block Number' */, 'subtitle':this.props.app_state.loc['2494']/* 'age' */, 'barwidth':this.get_number_width(age), 'number':`${number}`, 'barcolor':'', 'relativepower':`${relativepower} `+this.props.app_state.loc['2495']/* ago */, 'number_when_tapped':this.is_post_anonymous(object) ? '???' :`${new Date(time*1000).toLocaleDateString(undefined, { weekday: 'short' })} ${(new Date(time*1000).toLocaleString())}` },
            
            'reply_count':{'title':`${number_with_commas(number_of_replies)}`, 'details': this.props.app_state.loc['2815']/* 'Number of Replies.' */, 'size':'l'},
            'award_count':{'title':`${number_with_commas(number_of_awards)}`, 'details': this.props.app_state.loc['2816']/* 'Number of Awards.' */, 'size':'l'},

            'genre':{'title':genre, 'details':this.props.app_state.loc['a311y']/* 'Album Genre.' */, 'size':'l'},
            'year':{'title':year, 'details':this.props.app_state.loc['a311aa']/* 'Year Recorded.' */, 'size':'l'},
            'author':{'title':author, 'details':this.props.app_state.loc['a311ac']/* 'Author' */, 'size':'l'},
            'copyright':{'title':copyright, 'details':this.props.app_state.loc['a311ae']/* 'Copyright' */, 'size':'l'},
            'comment':{'title':comment, 'details':this.props.app_state.loc['a311ag']/* 'Comment' */, 'size':'l'},
            'listing_type':{'title':listing_type, 'details':this.props.app_state.loc['a311aw']/* 'Post Type.' */, 'size':'l'},
            'banner-icon':{'header':'', 'subtitle':'', 'image':image},

            'id2':{'title':author, 'details':title, 'size':'l', 'image':image, 'border_radius':'7px'},

            'purchase_recipient':{'title':purchase_recipient, 'details':this.props.app_state.loc['a311bd']/* 'Purchase Recipient' */, 'size':'l'},
            'album_sales':{'title':number_with_commas(object['album_sales']), 'details':this.props.app_state.loc['2973']/* 'Album Sales' */, 'size':'l'},
            'song_sales':{'title':number_with_commas(object['song_sales']), 'details':this.props.app_state.loc['2974']/* 'Song Sales' */, 'size':'l'},
        }
    }


    render_sream_and_view_count_if_any(object){
        var view_count = this.get_audio_files_view_counts(object)
        var stream_bytes_count = this.calculate_total_streaming(object)

        if(bigInt(stream_bytes_count).greater(0)){
            var views_text = this.props.app_state.loc['2509n']/* views */
            if(view_count == 1){
                views_text = this.props.app_state.loc['2509o']/* view */
            }
            var title =  `${number_with_commas(view_count)} ${views_text}`
            var formatted_size = this.format_data_size(stream_bytes_count)
            var size = formatted_size['size']+' '+formatted_size['unit']
            var details = this.props.app_state.loc['2509q']/* '$ streamed' */.replace('$', size)
            return(
                <div>
                    {this.render_detail_item('3', {'details':details, 'title':title, 'size':'l'})}
                    <div style={{height:10}}/>
                </div>
            )
        }
        else if(this.contains_nitro_file(object) == true){
            return(
                <div>
                    {this.render_small_skeleton_object2()}
                    <div style={{height:10}}/>
                </div>
            )
        }
    }

    render_small_skeleton_object2(){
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
                <SkeletonTheme baseColor={this.props.theme['view_group_card_item_background']} highlightColor={this.props.theme['loading_highlight_color']}>
                    <div style={styles.container}>
                        <Skeleton style={styles.skeletonBox} />
                        <img src={this.props.app_state.theme['letter']} alt="" style={styles.centerImage} />
                    </div>
                </SkeletonTheme>
            </div>
        )
    }

    contains_nitro_file(object){
        var contains = false
        var songs = object['ipfs'].songs
        songs.forEach(song => {
            const track = song['track']
            var ecid_obj = this.get_cid_split(track)
            if(this.props.app_state.uploaded_data[ecid_obj['filetype']] != null && this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']] != null){
                var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
                if(data['nitro'] != null){
                    contains = true
                }
            }
        });

        return contains
    }

    calculate_total_streaming(object){
        var bytes_treamed = 0
        var songs = object['ipfs'].songs
        songs.forEach(song => {
            const track = song['track']
            var ecid_obj = this.get_cid_split(track)
            if(this.props.app_state.uploaded_data[ecid_obj['filetype']] != null && this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']] != null){
                var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
                var file = data['hash']
                var stream_data = this.props.app_state.file_streaming_data[file]
                if(stream_data != null){
                    var stream_data_object = stream_data.files_stream_count
                    var time_keys = Object.keys(stream_data_object)
                    time_keys.forEach(key => {
                        bytes_treamed = bigInt(bytes_treamed).plus(stream_data_object[key])
                    });
                }
            }
        });
        return bytes_treamed
    }

    get_audio_files_view_counts(object){
        var view_count = 0
        var songs = object['ipfs'].songs
        songs.forEach(song => {
            const track = song['track']
            var ecid_obj = this.get_cid_split(track)
            if(this.props.app_state.uploaded_data[ecid_obj['filetype']] != null && this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']] != null){
                var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
                var file = data['hash']
                var stream_data = this.props.app_state.file_streaming_data[file]
                if(stream_data != null){
                    const views = stream_data.files_view_count
                    view_count = bigInt(view_count).plus(views)
                }
            }
        });

        return view_count
    }

    render_album_sales_data(object, item){
        var my_account = this.props.app_state.user_account_id[object['e5']]

        if(object['event'].returnValues.p5 == my_account){
            return(
                <div>
                    {this.render_detail_item('3', item['album_sales'])}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', item['song_sales'])}
                    <div style={{height: 10}}/>
                </div>
            )
        }
    }

    is_post_nsfw(object){
        if(object['ipfs'].get_post_nsfw_option == null) return false
        var selected_nsfw_option = this.get_selected_item2(object['ipfs'].get_post_nsfw_option, 'e')
        if(selected_nsfw_option == 1) return true
    }


    render_edit_object_button(object){
        // var object = this.get_post_items()[this.props.selected_audio_item];
        var my_account = this.props.app_state.user_account_id[object['e5']]

        if(object['event'].returnValues.p5 == my_account){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527b']/* Edit Indexed Audiopost' */, 'details':this.props.app_state.loc['a2527c']/* 'Change the basic details for your Indexed Audiopost' */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_basic_edit_object_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2520']/* 'Perform Action' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    open_basic_edit_object_ui(object){
        this.props.open_edit_object('10', object)
    }

    render_award_button(object){
        var my_account = this.props.app_state.user_account_id[object['e5']]

        if(object['event'].returnValues.p5 != my_account){
            return(
                <div>
                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2521']/* 'Give Award' */, 'details':this.props.app_state.loc['2522']/* `Send a tip to the post's author` */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_award_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['2523']/* 'Send Award' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    open_award_ui(object){
        // var object = this.get_post_items()[this.props.selected_audio_item];
        this.props.open_award_ui(object)
    }


    render_play_media_button(object){
        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'size':'l', 'title':this.props.app_state.loc['a2527q']/* '▶️ Play Album' */, 'details':this.props.app_state.loc['a2527r']/* 'Play all the tracks in this audiopost.' */})}
                <div style={{height:10}}/>
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        <div onClick={()=> this.play_album(object)}>
                            {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527q']/* '▶️ Play Album.' */, 'action':''},)}
                        </div>
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        <div onClick={()=> this.shuffle_album(object)}>
                            {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527s']/* '🔀 Shuffle Album' */, 'action':''},)}
                        </div>
                    </div>
                </div>
            </div>
        )
    }


    render_hide_audiopost_button(object){
        if(this.is_page_my_collection_page()){
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527ch']/* `🗑️ Hide/Show Audiopost Tracks` */, 'details':this.props.app_state.loc['a2527ci']/* `Hide or show the tracks youve added in this audiopost.` */, 'size':'l'})}
                    <div style={{height:10}}/>
                    <div onClick={()=>this.open_hide_audiopost_ui(object)}>
                        {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527cj']/* 'Hide/Show' */, 'action':''})}
                    </div>
                </div>
            )
        }
    }

    open_hide_audiopost_ui(object){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.props.notify(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
        }
        var songs = this.get_songs_to_display_if_in_my_collection_page(object)
        this.props.show_dialog_bottomsheet({'object':object, 'songs_to_hide':songs}, 'hide_audiopost_confirmation')
    }


    render_buy_album_button(object){
        var listing_type = object['ipfs'] == null ? 'Audiopost' :this.get_selected_item(object['ipfs'].get_listing_type_tags_option, 'e')
        var title = this.props.app_state.loc['a2527e']/* '🏷️ Buy' */+ ' '+listing_type
        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'title':title, 'details':this.props.app_state.loc['a2527f']/* `Purchase unlimited access to add it to your collection and playlists.` */, 'size':'l'})}
                <div style={{height:10}}/>
                <div onClick={()=>this.open_purchase_album_ui(object)}>
                    {this.render_detail_item('5', {'text':this.props.app_state.loc['a2527e']/* 'Buy' */, 'action':''})}
                </div>
            </div>
        )
    }

    open_purchase_album_ui(object){
        this.props.open_purchase_album_ui(object)
    }







    render_block_post_button(object){
        const me = this.props.app_state.user_account_id[object['e5']] || 1
        if(object['author'] == me) return;
        return(
            <div  onClick={() => this.block_post(object)}>
                <div style={{width:'auto', 'margin':'0px 3px 0px 3px'}}>
                    {this.render_detail_item('18', {'text':this.props.app_state.loc['c2527bj']/* 'Block Post. */, 'textsize':'12px', 'font':this.props.app_state.font, 'image':this.props.theme['block_post'], 'image_size':16, 'border_radius':'0px'})}
                </div>
            </div>
        )
        // return(
        //     <div>
        //         {this.render_detail_item('0')}
        //         {this.render_detail_item('3', {'title':this.props.app_state.loc['c2527bh']/* 'Block Post. */, 'details':this.props.app_state.loc['c2527bi']/* 'Block this post from being viewed by your followers.' */, 'size':'l'})}
        //         <div style={{height:10}}/>
        //         <div onClick={()=>this.block_post(object)}>
        //             {this.render_detail_item('5', {'text':this.props.app_state.loc['c2527bj']/* 'Block' */, 'action':''})}
        //         </div>
        //     </div>
        // )
    }

    block_post(object){
        this.props.block_post(object)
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









    render_audio_songs(object){
        var he = this.props.height-45
        var items = this.get_songs_to_display(object)
        var object_item = this.get_post_details_data(object)
        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'10px 10px 5px 10px'}}>
                    {this.render_detail_item('8', object_item['id2'])}
                    {this.render_detail_item('0')}
                    <div>
                        {items.map((item, index) => (
                            <div key={index}>
                                {this.render_song(item, object, index, 'album')} 
                                <div style={{height:5}}/>
                            </div>
                        ))}
                    </div>
                    {this.render_unadded_songs_if_in_my_collection_page(object)}
                </div>
            </div>
        )
    }

    render_unadded_songs_if_in_my_collection_page(object){
        var items = this.get_songs_to_display_if_in_my_collection_page(object)
        if(items.length > 0){
            return(
                <div>
                    {this.render_detail_item('0')}
                    {items.map((item, index) => (
                        <div key={index}>
                            {this.render_song(item, object, index, 'album', true)} 
                            <div style={{height:5}}/>
                        </div>
                    ))}
                </div>
            )
        }
    }

    render_song(item, object, index, type, is_other){
        var audio_file = item['track']
        if(!this.has_file_loaded(audio_file)){
            return(
                <div>
                    {this.render_small_skeleton_object()}
                </div>
            )
        }
        var border_radius = '7px';
        var text_align = 'left'
        var padding = '10px 15px 10px 15px'
        var font_size = ['15px', '12px', 19, 50];
        var explicit_selection = item['explicit'] == null ? 0 : this.get_selected_item2(item['explicit'], 'e')
        var explicit_text = explicit_selection == 1 ? '🅴 ' : ''

        var song_title = explicit_text + item['song_title'] + ( this.is_song_available_for_adding_to_playlist(item) ? ' ✅':'')
        var song_details = item['song_composer']
        var song_length = this.get_song_duration(item)
        var text_color = this.props.theme['secondary_text_color']
        if(this.is_song_playing(item)){
            song_length = '▶ '+song_length
            text_color = this.props.theme['primary_text_color']
        }
        var word_wrap_value = this.longest_word_length(song_title) > 53 ? 'break-word' : 'normal'
        var view_count = this.get_file_view_count(audio_file)
        var opacity = is_other == true ? 0.7 : 1.0
        return(
            <div onClick={() => this.when_song_item_clicked_selector(item, object, type)}>
                <div style={{'display': 'flex','flex-direction': 'row','padding': padding,'margin':'0px 0px 0px 0px', 'background-color': this.props.theme['view_group_card_item_background'],'border-radius': border_radius, 'opacity':opacity}}>
                    {this.render_image_if_playlist_item(item, type)}
                    {this.render_space_if_playlist_item(type)}
                    <div style={{height:'100%', width:'100%'}}>
                        <div>
                            <div className="row">
                                <div className="col-10" style={{'padding': '0px 0px 0px 13px' }}> 
                                    <p style={{'font-size': font_size[0],'color': this.props.theme['primary_text_color'],'margin': '0px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', height:'auto', 'word-wrap': word_wrap_value, 'overflow-wrap':word_wrap_value, 'text-align':text_align}}>{song_title}</p>
                                </div>
                                <div className="col-2" style={{'padding': '5px 15px 0px 0px' }}>
                                    <p style={{'color': text_color, 'font-size': '10px', height: 7, 'padding-top':' 0.5px', 'font-family': this.props.font}} className="text-end">{song_length}</p>
                                </div>
                            </div>
                            <p style={{'font-size': font_size[1],'color': this.props.theme['secondary_text_color'],'margin': '-3px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', 'white-space': 'pre-line', 'overflow-wrap':'break-word', 'text-align':text_align}} >{song_details}</p>
                            {this.render_views_text_if_not_zero(view_count)}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    render_views_text_if_not_zero(view_count){
        if(view_count > 0){
            var views_text = this.props.app_state.loc['2509n']/* views */
            if(view_count == 1){
                views_text = this.props.app_state.loc['2509o']/* view */
            }
            var details = `${this.format_view_count(view_count)} ${views_text}`
            return(
                <p style={{'font-size': '10px','color': this.props.theme['secondary_text_color'],'margin': '0px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', 'white-space': 'pre-line', 'overflow-wrap':'break-word', 'text-align':'left'}} >{details}</p>
            )
        }
    }

    format_view_count(view_count){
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

    get_file_view_count(track){
        var ecid_obj = this.get_cid_split(track)
        if(this.props.app_state.uploaded_data[ecid_obj['filetype']] != null && this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']] != null){
            var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
            var file = data['hash']
            var stream_data = this.props.app_state.file_streaming_data[file]
            if(stream_data != null){
                return stream_data.files_view_count
            }
        }
        return 0
    }

    has_file_loaded(audio_file){
        var ecid_obj = this.get_cid_split(audio_file)
        if(this.props.app_state.uploaded_data[ecid_obj['filetype']] == null) return false;
        var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
        if(data == null || data['data'] == null) return false
        return true
    }

    longest_word_length(text) {
        if(text == null) {
            return 0
        }
        return text.toString()
            .split(/\s+/) // Split by whitespace (handles multiple spaces & newlines)
            .reduce((maxLength, word) => Math.max(maxLength, word.length), 0);
    }

    is_song_available_for_adding_to_playlist(song){
        var my_songs = this.props.app_state.my_tracks
        if(my_songs.includes(song['song_id'])){
            return true
        }
        return false
    }

    render_image_if_playlist_item(item, type){
        var img = item['album_art']
        if(type == 'playlist'){
            return(
                <div>
                    <img src={this.get_image_from_file(img)} alt="" style={{height:43 ,width:'auto', 'border-radius': '10px'}}/>
                </div>
            )
        }
    }

    render_space_if_playlist_item(type){
        if(type == 'playlist'){
            return(
                <div style={{width:10}}></div>
            )
        }
    }

    get_song_duration(item){
        var duration = '0:00'
        // console.log('get_song_duration', 'basic_data', item['basic_data'])
        if(item['basic_data'] != null && item['basic_data']['format'] != null){
            var format = item['basic_data']['format']
            if(format['duration'] != null){
               var min = Math.floor(parseInt(format['duration']) / 60)
               var sec = parseInt(format['duration']) % 60
               duration = min+':'+sec
            }
        }
        return duration
    }

    is_song_playing(item){
        if(this.props.app_state.current_playing_song != null && this.props.app_state.current_playing_song['song_id'] == item['song_id']){
            return true
        }
        return false
    }


    when_song_item_clicked_selector(item, object, type){
        if(type == 'album'){
            this.when_song_item_clicked(item, object)
        }else{
            this.when_song_item_clicked2(item, object)
        }
    }

    when_song_item_clicked(item, object){
        let me = this;
        if(Date.now() - this.last_all_click_time3 < 200){
            clearTimeout(this.all_timeout3);
            //double tap
            item['object'] = object
            item['album_art'] = object['ipfs'].album_art
            me.props.show_dialog_bottomsheet({'item':item, 'object':object, 'from':'audio_details_section'}, 'song_options')
        }else{
            this.all_timeout3 = setTimeout(function() {
                clearTimeout(this.all_timeout3);
                // single tap
                me.play_song(item, object)
            }, 200);
        }
        this.last_all_click_time3 = Date.now();
    }

    play_song(item, object){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.props.notify(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
        }
        else if(!this.is_song_available_for_adding_to_playlist(item) && (this.does_subscriptions_exist_in_object(object) && !this.check_if_sender_has_paid_subscriptions(object))){
            if(this.does_subscriptions_exist_in_object(object)){
                //show view for paying subscriptions, then play song
                this.props.show_post_item_preview_with_subscription(object, 'audio')
            }
            else if(!this.is_song_available_for_adding_to_playlist(item)){
                //show view for buying song, then play song
                this.props.show_dialog_bottomsheet({'object':object, 'song':item, 'preferred_audio_items':this.get_preferred_audio_items(), 'is_page_my_collection_page':this.is_page_my_collection_page()}, 'quick_purchase_song')
            }
        }
        else{
            this.props.play_song(item, object, this.get_preferred_audio_items(), this.is_page_my_collection_page(), false)
        }
    }

    get_preferred_audio_items(){
        var all_audios = this.get_audio_items()
        if(this.is_page_my_collection_page()){
            // var my_added_album_ids = this.props.app_state.my_albums.reverse()
            // var my_acquired_albums = []
            // for(var i=0; i<my_added_album_ids.length; i++){
            //     var obj = this.get_item_in_array2(my_added_album_ids[i], all_audios)
            //     if(obj != null) my_acquired_albums.push(obj)
            // }
            // return my_acquired_albums
            return this.props.app_state.my_acquired_audios.reverse()
        }
        return all_audios
    }

    get_item_in_array2(id, object_array){
        var object = object_array.find(x => x['id'] === id);
        return object
    }

    get_songs_to_display(object){
        if(this.is_page_my_collection_page()){
            var songs_to_display = []
            var items = object['ipfs'].songs
            items.forEach(song => {
                if(this.is_song_available_for_adding_to_playlist(song)){
                    songs_to_display.push(song)
                }
            });
            return songs_to_display
        }else{
            return object['ipfs'].songs
        }
    }

    get_songs_to_display_if_in_my_collection_page(object){
        if(this.is_page_my_collection_page()){
            var songs_to_display = []
            var items = object['ipfs'].songs
            items.forEach(song => {
                if(!this.is_song_available_for_adding_to_playlist(song) && !this.is_song_hidden_from_my_view(object, song)){
                    songs_to_display.push(song)
                }
            });
            return songs_to_display
        }
        else if(this.is_page_my_hidden_page()){
            var songs_to_display = []
            var items = object['ipfs'].songs
            items.forEach(song => {
                if(!this.is_song_available_for_adding_to_playlist(song) && this.is_song_hidden_from_my_view(object, song)){
                    songs_to_display.push(song)
                }
            });
            return songs_to_display
        }
        else{
            return []
        }
    }

    is_song_hidden_from_my_view(object, song){
        const hidden_object_data = this.props.app_state.hidden_audioposts[object['e5_id']]
        if(hidden_object_data != null){
            const hidden_songs = hidden_object_data['song_ids']
            return hidden_songs.includes(song['song_id'])
        }else{
            return false
        }
    }

    is_page_my_collection_page(){
        var page_id = this.props.get_page_id()
        var my_collection_page_id = this.props.app_state.loc['1264k']/* 'audioport' */ + this.props.app_state.loc['1264l']/* 'acquired' */
        if(page_id == my_collection_page_id){
            return true
        }
        return false
    }

    is_page_my_hidden_page(){
        var page_id = this.props.get_page_id()
        var my_collection_page_id = this.props.app_state.loc['1264k']/* 'audioport' */ + this.props.app_state.loc['c311ct']/* 'hidden 🗑️' */
        if(page_id == my_collection_page_id){
            return true
        }
        return false
    }

    is_song_available_for_adding_to_playlist(song){
        var my_songs = this.props.app_state.my_tracks
        if(my_songs.includes(song['song_id']) || song['price_data'].length == 0){
            return true
        }
        return false
    }

    does_subscriptions_exist_in_object(object){
        var required_subscriptions = object['ipfs'].selected_subscriptions
        var creator_group_subscriptions = object['ipfs'].creator_group_subscriptions
        if((creator_group_subscriptions != null && creator_group_subscriptions.length > 0) || (required_subscriptions != null && required_subscriptions.length > 0)){
            return true
        }
        return false
    }

    check_if_sender_has_paid_subscriptions(object){
        var required_subscriptions = object['ipfs'].selected_subscriptions
        var creator_group_subscriptions = object['ipfs'].creator_group_subscriptions
        
        if(creator_group_subscriptions != null && creator_group_subscriptions.length > 0){
            var has_sender_paid_all_subs = false
            creator_group_subscriptions.forEach(subscription_e5_id => {
                var subscription_id = subscription_e5_id.split('E')[0]
                var subscription_e5 = 'E'+subscription_e5_id.split('E')[1]
                if(this.has_paid_subscription(parseInt(subscription_id), subscription_e5)){
                    //if at least one subscription has been paid
                    has_sender_paid_all_subs = true
                }
            });
            return has_sender_paid_all_subs
        }
        else if(required_subscriptions != null && required_subscriptions.length > 0){
            var has_sender_paid_all_subs2 = false
            required_subscriptions.forEach(subscription_e5_id => {
                var subscription_id = subscription_e5_id
                var subscription_e5 = 'E25'
                if(subscription_e5_id.includes('E')){
                    subscription_id = subscription_e5_id.split('E')[0]
                    subscription_e5 = 'E'+subscription_e5_id.split('E')[1]
                }
                if(this.has_paid_subscription(parseInt(subscription_id), subscription_e5)){
                    has_sender_paid_all_subs2 =  true
                }
            });
            return has_sender_paid_all_subs2
        }else{
            return true
        }
    }

    has_paid_subscription(subscription_id, e5){
        var my_payment = this.props.app_state.my_subscription_payment_mappings[e5][subscription_id]
        if(my_payment == null || my_payment == 0) return false;
        return true
    }









    render_playlist_songs(object){
        var he = this.props.height-45
        var items = object['songs']
        if(items.length == 0){
            return ( 
                <div>
                    <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                        <div style={{ 'overflow-y': 'auto', height: he, padding:'10px 10px 5px 10px'}}>
                            {this.render_detail_item('3', {'title':object['title'], 'details':object['details'], 'size':'l'})}
                            {this.render_detail_item('0')}
                            {this.render_empty_views(3)}
                        </div>
                    </div>
                </div>
            );
        }
        return(
            <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                <div style={{ 'overflow-y': 'auto', height: he, padding:'10px 10px 5px 10px'}}>
                    {this.render_detail_item('3', {'title':object['title'], 'details':object['details'], 'size':'l'})}
                    {this.render_detail_item('0')}
                    {/* <div>
                        {items.map((item, index) => (
                            <div key={index}>
                                {this.render_song(item, object, index, 'playlist')} 
                                <div style={{height:2}}/>
                            </div>
                        ))}
                    </div> */}
                    <Reorder
                        reorderId="my-list" // Unique ID that is used internally to track this list (required)
                        holdTime={250} // Default hold time before dragging begins (mouse & touch) (optional), defaults to 0
                        touchHoldTime={250} // Hold time before dragging begins on touch devices (optional), defaults to holdTime
                        mouseHoldTime={250} // Hold time before dragging begins with mouse (optional), defaults to holdTime
                        onReorder={(event, previousIndex, nextIndex, fromId, toId) => this.handleDragEnd(event, previousIndex, nextIndex, fromId, toId, object)} // Callback when an item is dropped (you will need this to update your state)
                        >
                        {items.map((item, index) => (
                            <div key={index}>
                                {this.render_song(item, object, index, 'playlist')} 
                                <div style={{height:2}}/>
                            </div>
                        ))
                            /*
                            Note this example is an ImmutableJS List so we must convert it to an array.
                            I've left this up to you to covert to an array, as react-reorder updates a lot,
                            and if I called this internally it could get rather slow,
                            whereas you have greater control over your component updates.
                            */
                        }
                    </Reorder>
                </div>
            </div>
        )
    }

    handleDragEnd = (event, previousIndex, nextIndex, fromId, toId, object) => {
        console.log('handleDragEnd',event)
        // var object = this.get_item_in_playlists(this.get_audio_items(), this.props.selected_audio_item)
        var list = object['songs'].slice()

        this.props.update_order_of_songs_in_playlist(object, reorder(list, previousIndex, nextIndex))
    };

    when_song_item_clicked2(item, object){
        let me = this;
        if(Date.now() - this.last_all_click_time3 < 200){
            clearTimeout(this.all_timeout3);
            //double tap
            me.props.show_dialog_bottomsheet({'item':item, 'object':object, 'from':'audio_details_section2'}, 'song_options')
        }else{
            this.all_timeout3 = setTimeout(function() {
                clearTimeout(this.all_timeout3);
                // single tap
                me.play_song_in_playlist(item, object)
            }, 200);
        }
        this.last_all_click_time3 = Date.now();
    }

    play_song_in_playlist(item, object){
        if(!this.props.app_state.has_wallet_been_set && !this.props.app_state.has_account_been_loaded_from_storage){
            this.props.notify(this.props.app_state.loc['a2527p']/* 'You need to set your account first.' */, 5000)
        }else{
            this.props.play_song_in_playlist(item, object, false)
        }
        
    }









    render_discography(object){
        var he = this.props.height-45
        var items = [].concat(this.get_authors_discography(object))
        if(items.length == 0){
            return;
        }
        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527bb']/* 'Discography.' */, 'details':this.props.app_state.loc['a2527bc']/* 'Audioposts by ' */+this.get_senders_name(object['event'].returnValues.p5, object), 'size':'l'})}
                <div style={{height:10}}/>

                <div style={{'margin':'3px 5px 0px 5px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                    <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                        {items.reverse().map((item, index) => (
                            <li style={{'display': 'inline-block', 'margin': '0px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={() => this.when_discography_item_clicked(index, item)}>
                                {this.render_discography_item(item)}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        )
    }

    render_discography_item(object){
        var default_image = this.props.app_state.static_assets['music_label']
        var image = object['ipfs'] == null ? default_image :object['ipfs'].album_art
        var title = object['ipfs'] == null ? 'Audiopost ID' : object['ipfs'].entered_title_text
        var sender = this.get_senders_name(object['event'].returnValues.p5, object);
        var author = object['ipfs'] == null ? sender : object['ipfs'].entered_author_text
        return(
            <div style={{width:'auto', height:'auto'}}>
                <img src={this.get_image_from_file(image)} alt="" style={{height:'auto' ,width:'auto','border-radius': '10px'}}/>
                <div style={{height:5}}/>
                <p style={{'color': this.props.theme['primary_text_color'], width:'auto', 'font-size': '12px', 'margin':'0px'}} className="fw-bold">{this.truncate(title, 15)}</p>
            </div>
        )
    }

    when_discography_item_clicked(index, object){
        this.setState({navigate_view_post_list_detail_tags_object: this.get_navigate_view_post_list_detail_tags_object_tags()})
        var me = this;
        setTimeout(function() {
            me.props.when_discography_audio_item_clicked(object)
        }, (1 * 500));
    }

    get_authors_discography(object){
        return this.filter_for_taken_down_posts(this.sort_by_author(this.props.get_audio_items('discography'), object))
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
            if(!this.is_post_taken_down_for_sender(object) && this.check_if_sender_has_paid_subscriptions(object)){
                filtered_objects.push(object)
            }
        });
        return filtered_objects
    }

    check_if_sender_has_paid_subscriptions(object){
        var required_subscriptions = object['ipfs'].selected_subscriptions
        var creator_group_subscriptions = object['ipfs'].creator_group_subscriptions
        
        if(creator_group_subscriptions != null && creator_group_subscriptions.length > 0){
            var has_sender_paid_all_subs = false
            creator_group_subscriptions.forEach(subscription_e5_id => {
                var subscription_id = subscription_e5_id.split('E')[0]
                var subscription_e5 = 'E'+subscription_e5_id.split('E')[1]
                if(this.has_paid_subscription(parseInt(subscription_id), subscription_e5)){
                    //if at least one subscription has been paid
                    has_sender_paid_all_subs=  true
                }
            });
            return has_sender_paid_all_subs
        }
        else if(required_subscriptions != null && required_subscriptions.length > 0){
            var has_sender_paid_all_subs2 = false
            required_subscriptions.forEach(subscription_e5_id => {
                var subscription_id = subscription_e5_id
                var subscription_e5 = 'E25'
                if(subscription_e5_id.includes('E')){
                    subscription_id = subscription_e5_id.split('E')[0]
                    subscription_e5 = 'E'+subscription_e5_id.split('E')[1]
                }
                if(this.has_paid_subscription(parseInt(subscription_id), subscription_e5)){
                    has_sender_paid_all_subs2 =  true
                }
            });
            return has_sender_paid_all_subs2
        }else{
            return true
        }
    }

    has_paid_subscription(subscription_id, e5){
        var my_payment = this.props.app_state.my_subscription_payment_mappings[e5][subscription_id]
        if(my_payment == null || my_payment == 0) return false;
        return true
    }











    render_similar_audioposts(object){
        var he = this.props.height-45
        var items = [].concat(this.get_similar_posts(object))
        if(items.length == 0){
            return;
        }
        return(
            <div>
                {this.render_detail_item('0')}
                {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527bd']/* 'Similar Audioposts.' */, 'details':this.props.app_state.loc['a2527be']/* 'Some posts similar to the audiopost by its tags' */, 'size':'l'})}
                <div style={{height:10}}/>

                <div style={{'margin':'3px 5px 0px 5px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                    <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                        {items.reverse().map((item, index) => (
                            <li style={{'display': 'inline-block', 'margin': '0px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={() => this.when_discography_item_clicked(index, item)}>
                                {this.render_similar_audiopost_item(item)}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        )
    }

    render_similar_audiopost_item(object){
        var default_image = this.props.app_state.static_assets['music_label']
        var image = object['ipfs'] == null ? default_image :object['ipfs'].album_art
        var title = object['ipfs'] == null ? 'Audiopost ID' : object['ipfs'].entered_title_text
        var sender = this.get_senders_name(object['event'].returnValues.p5, object);
        var author = object['ipfs'] == null ? sender : object['ipfs'].entered_author_text
        return(
            <div style={{width:'auto', height:'auto'}}>
                <img src={this.get_image_from_file(image)} alt="" style={{height:'auto' ,width:'auto','border-radius': '10px'}}/>
                <div style={{height:5}}/>
                <p style={{'color': this.props.theme['primary_text_color'], 'font-size': '12px', 'margin':'0px'}} className="fw-bold">{this.truncate(title, 20)}</p>
                <p style={{'color': this.props.theme['secondary_text_color'], 'font-size': '9px', 'margin':'0px'}}>{this.truncate(author, 15)}</p>
            </div>
        )
    }

    get_similar_posts(object){
        const similar_post_ids = this.props.similar_posts[object['e5_id']] || []
        if(similar_post_ids.length == 0){
            return []
        }
        const similar_objects = this.get_items_from_array_and_pointers(this.props.get_audio_items('discography'), similar_post_ids)
        return this.filter_for_bought_posts(this.filter_for_taken_down_posts(similar_objects))
    }

    get_items_from_array_and_pointers(all_objects, pointers){
        const objMap = new Map(all_objects.map(o => [o['e5_id'], o]));
        return pointers.map(id => objMap.get(id)).filter(Boolean);
    }

    sort_feed_based_on_my_section_tags(objects, current_album){
        var feed_objs = []
        var section_tags = current_album['ipfs'].entered_indexing_tags

        feed_objs = objects.filter(function (object) {
            var object_tags = object['ipfs'].entered_indexing_tags
            var includes = section_tags.some(r=> object_tags.includes(r))
            return (includes && current_album['e5_id'] != object['e5_id'])
        });

        var selected_objects = []
        feed_objs.forEach(object => {
            var object_tags = object['ipfs'].entered_indexing_tags
            var exact_count = 0
            section_tags.forEach(tag => {
                if(object_tags.includes(tag)){
                    exact_count++
                }
            });
            if(exact_count >= 2){
                selected_objects.push(object)
            }
        });


        return selected_objects
    }

    filter_for_bought_posts(objects){
        var recommended_audiopost_threshold = this.props.app_state.recommended_audiopost_threshold
        var recommended_audio_threshold = this.props.app_state.recommended_audio_threshold
        var recommended_objs = objects.filter(function (object) {
            var song_sales = object['song_sales']
            var album_sales = object['album_sales']
            return (song_sales > recommended_audio_threshold || album_sales > recommended_audiopost_threshold)
        });

        return recommended_objs
    }









    render_author_discography_section(object){
        var he = this.props.height-47
        return(
            <div>
                <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                    <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                        <div style={{padding:'5px 5px 5px 5px'}}>
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527bb']/* 'Discography.' */, 'details':this.props.app_state.loc['a2527bg']/* 'All the available audioposts by the author are listed below. */, 'size':'l'})} 
                        </div>
                        <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                        <div style={{padding:'5px 10px 5px 10px'}}>
                            {this.render_author_discography_items(object)}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    render_author_discography_items(object){
        var items = [].concat(this.get_authors_discography(object))
        var background_color = this.props.theme['card_background_color']
        var col = Math.round(400 / 200)
        var w = (this.state.screen_width / 2) - 10
        var rowHeight = w+40;
        if(items.length == 0){
            var items = ['1','1']
            return(
                <div>
                    <ImageList sx={{ width: 'auto', height: 'auto' }} cols={col} rowHeight={rowHeight}>
                        {items.map((item, index) => (
                            <ImageListItem key={index}>
                                {this.is_loading_object_data() == true ? this.render_skeleton_object(w) : this.render_discography_empty_item(w)}
                            </ImageListItem>
                        ))}
                    </ImageList>
                </div>
            )
        }else{
            return(
                <div>
                    <ImageList sx={{ width: 'auto', height: 'auto' }} cols={col} rowHeight={rowHeight}>
                        {items.reverse().map((item, index) => (
                            <ImageListItem key={index}>
                                <div onClick={() => this.when_discography_item_clicked(index, item)}>
                                    {this.render_my_bought_audio_item(item, index, w)}
                                </div> 
                            </ImageListItem>
                        ))}
                    </ImageList>
                </div>
            )
        }
    }

    render_discography_empty_item(w){
        var background_color = this.props.theme['card_background_color']
        return(
            <div style={{height:w, width:w, 'background-color': background_color, 'border-radius': '5px','padding':'10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                <div style={{'margin':'0px 0px 0px 0px'}}>
                    <img alt="" src={this.props.app_state.theme['letter']} style={{height:50 ,width:'auto'}} />
                </div>
            </div>
        )
    }

    is_loading_object_data(){
        return this.props.app_state.is_fetching_objects[this.props.app_state.loc['1264k']/* 'audioport' */] == true;
    }

    render_skeleton_object(w){
        const styles = {
            container: {
                position: 'relative',
                width: w,
                height: w,
                borderRadius: '5px',
                overflow: 'hidden',
            },
            skeletonBox: {
                width: '100%',
                height: '100%',
                borderRadius: '5px',
            },
            centerImage: {
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 'auto',
                height: 50,
                objectFit: 'contain',
                opacity: 1,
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

    render_my_bought_audio_item(object, index, w){
        var default_image = this.props.app_state.static_assets['music_label']
        var image = object['ipfs'] == null ? default_image :object['ipfs'].album_art
        var title = object['ipfs'] == null ? 'Audiopost ID' : object['ipfs'].entered_title_text
        var sender = this.get_senders_name(object['event'].returnValues.p5, object);
        var author = object['ipfs'] == null ? sender : object['ipfs'].entered_author_text
        return(
            <div style={{width:w, height:'auto'}}>
                <img src={this.get_image_from_file(image)} alt="" style={{height:w ,width:w,'border-radius': '10px'}}/>
                <div style={{height:5}}/>
                <p style={{'color': this.props.theme['primary_text_color'], 'font-size': '12px', 'margin':'0px'}} className="fw-bold">{this.truncate(title, 15)}</p>
                <p style={{'color': this.props.theme['secondary_text_color'], 'font-size': '9px', 'margin':'0px'}}>{this.truncate(author, 20)}</p>
            </div>
        )
    }











    render_similar_audioposts_section(object){
        var he = this.props.height-47
        return(
            <div>
                <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                    <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                        <div style={{padding:'5px 5px 5px 5px'}}>
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527bi']/* 'Similar Posts.' */, 'details':this.props.app_state.loc['a2527bj']/* 'Posts Similar to the Audiopost. */, 'size':'l'})} 
                        </div>
                        <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                        {this.render_similar_audioposts_in_list(object)}
                    </div>
                </div>
            </div>
        )
    }

    render_similar_audioposts_in_list(object){
        var middle = this.props.height-200;
        var items = [].concat(this.get_similar_posts(object))

        if(items.length == 0){
            items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <div style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <div style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.is_loading_object_data() == true ? this.render_skeleton_object2() : this.render_empty_object()}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )
        }else{
            return(
                <div style={{overflow: 'auto', maxHeight: middle, 'display': 'flex', 'flex-direction': 'column-reverse'}}>
                    <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                        <div>
                            {items.reverse().map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={() => this.when_discography_item_clicked(index, item)}>
                                    <div>
                                        {this.render_similar_audiopost_item_in_list(item)}
                                        <div style={{height: 4}}/>
                                    </div>
                                </li>
                            ))}    
                        </div>
                    </ul>
                </div>
            )
        }
    }

    render_similar_audiopost_item_in_list(object){
        var title = object['ipfs'] == null ? 'Audiopost ID' : object['ipfs'].entered_title_text
        var sender = this.get_senders_name(object['event'].returnValues.p5, object);
        var author = object['ipfs'] == null ? sender : object['ipfs'].entered_author_text
        if(this.is_post_anonymous(object)){
            author = ''
        }
        var default_image = this.props.app_state.static_assets['music_label']
        var image = object['ipfs'] == null ? default_image :object['ipfs'].album_art
        return(
            <div>
                {this.render_detail_item('8', {'title':author, 'details':title, 'size':'l', 'image':image, 'border_radius':'7px'})}
            </div>
        )
    }

    render_empty_object(){
        var background_color = this.props.theme['card_background_color']
        return(
            <div style={{height:160, width:'100%', 'background-color': background_color, 'border-radius': '15px','padding':'10px 0px 0px 10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                <div style={{'margin':'10px 20px 0px 0px'}}>
                    <img alt="" src={this.props.app_state.theme['letter']} style={{height:60 ,width:'auto'}} />
                    <p style={{'display': 'flex', 'align-items':'center','justify-content':'center', 'padding':'5px 0px 0px 7px', 'color': 'gray'}}></p>
                </div>
            </div>
        );
    }

    render_skeleton_object2(){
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







    render_stream_charts_if_exists(object){
        const available_streaming_files_data = this.get_files_containing_stream_info(object)
        if(available_streaming_files_data.available_files.length > 0){
            const current_file = this.state.selected_chart_song[object['e5_id']] || available_streaming_files_data.available_files[0]
            const files_stream_count_data = this.props.app_state.file_streaming_data[current_file]['files_stream_count']
            const data_points_data = this.get_steaming_stats_data_points(files_stream_count_data)
            return(
                <div>
                    {this.render_detail_item('0')}
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527ce']/* 'Streaming Stats.' */, 'details':this.props.app_state.loc['a2527cf']/* 'Chart containing the streaming info for your selected track over the selected period of time.' */, 'size':'l'})}
                    <div style={{height: 10}}/>
                    {this.render_my_available_songs(available_streaming_files_data.available_files_mapping, object)}
                    <div style={{height: 10}}/>

                    {this.render_detail_item('6', {'dataPoints':data_points_data.dps, 'start_time': data_points_data.starting_time, 'interval':110, 'y_axis_units':'Mbs'})}
                    <div style={{height: 10}}/>

                    <Tags font={this.props.app_state.font} page_tags_object={this.state.time_chart_tags_object} tag_size={'l'} when_tags_updated={this.when_time_chart_tags_object_updated.bind(this)} theme={this.props.theme}/>
                    <div style={{height: 10}}/>

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['a2527cg']/* 'Y-Axis: Streamed Data' */, 'details':this.props.app_state.loc['2391']/* 'X-Axis: Time' */, 'size':'s'})}
                    
                </div>
            )
        }
    }

    when_time_chart_tags_object_updated(tag_obj){
        this.setState({time_chart_tags_object: tag_obj})
    }

    get_steaming_stats_data_points(memory_stats_data){
        var data = []
        var timestamp_datapoints = this.filter_time_events(Object.keys(memory_stats_data), this.state.time_chart_tags_object, true)
        for(var i=0; i<timestamp_datapoints.length; i++){
            const focused_item = parseFloat(memory_stats_data[timestamp_datapoints[i]])
            data.push(focused_item/(1024*1024))

            if(i==timestamp_datapoints.length-1){
                var diff = Date.now()/1000 - timestamp_datapoints[i]
                for(var t=0; t<diff; t+=60*60*3){
                    if(data[data.length-1] == 0){
                        data.push(0)
                    }else{
                        data.push(data[data.length-1]*0.9999)   
                    }  
                }
            }
            else{
                var diff = timestamp_datapoints[i+1] - timestamp_datapoints[i]
                for(var t=0; t<diff; t+=60*60*3){
                    if(data[data.length-1] == 0){
                        data.push(0)
                    }else{
                        data.push(data[data.length-1]*0.9999) 
                    }
                }
            }
        }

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
                original_y_val = Math.round(result*(1024*1024));
                // yVal =  parseInt(bigInt(result).multiply(100).divide(largest))
                yVal = result
            }
            else{
                original_y_val = Math.round(data[factor * xVal]*(1024*1024))
                // yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest))
                yVal = data[factor * xVal]
            }
            if((largest) < (yVal)){
                largest = (yVal)
            }
            if(yVal != null && !isNaN(yVal)){
                var formatted_size = this.format_data_size(original_y_val)
                var indicator = formatted_size['size']+' '+formatted_size['unit']
                if(i%(Math.round(noOfDps/3)) == 0 && i != 0 && yVal != 0){
                    dps.push({x: xVal,y: yVal, indexLabel:""+indicator});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            } 
        }

        // for(var e=0; e<dps.length; e++){
        //     dps[e].y = (dps[e].y) * (100) / (largest)
        //     if(e>97 && dps[e].y == 0){
        //         dps[e].y = dps[e-1].y
        //     }
        // }

        const chart_starting_time = timestamp_datapoints.length == 0 ? 1000*60*60*24 : timestamp_datapoints[0]

        return { dps, largest, starting_time: chart_starting_time }
    }

    filter_time_events(timestamp_datapoints, tags, add_if_empty){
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
        var cutoff_time = Date.now() - (filter_value * 1000)
        timestamp_datapoints.forEach(event => {
            if(event > cutoff_time){
                data.push(event)
            }
        });

        if(data.length == 0 && timestamp_datapoints.length != 0 && add_if_empty == true){
            data.push(timestamp_datapoints[timestamp_datapoints.length-1])
        }

        return data
    }

    render_my_available_songs(available_files_mapping, object){
        const items = Object.keys(available_files_mapping)
        return(
            <div style={{'margin':'3px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '0px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                            {this.render_song_item_with_charts(item, available_files_mapping, object, index)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    get_files_containing_stream_info(object){
        var files = []
        var files_mapping = {}
        var songs = this.get_songs_to_display(object)
        songs.forEach(song => {
            files.push(song['track'])
            files_mapping[song['track']] = song
        });
        var available_files = []
        var available_files_mapping = {}
        files.forEach(track => {
            var ecid_obj = this.get_cid_split(track)
            if(this.props.app_state.uploaded_data[ecid_obj['filetype']] != null && this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']] != null){
                var data = this.props.app_state.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
                var file = data['hash']
                if(this.props.app_state.file_streaming_data[file] != null){
                    available_files.push(file)
                    available_files_mapping[file] = files_mapping[track]
                }
            }
        });
        return { available_files, available_files_mapping }
    }

    render_song_item_with_charts(selection, available_files_mapping, object, index){
        const item = available_files_mapping[selection]
        var explicit_selection = item['explicit'] == null ? 0 : this.get_selected_item2(item['explicit'], 'e')
        var explicit_text = explicit_selection == 1 ? '🅴 ' : ''
        var song_title = explicit_text + this.truncate(item['song_title'], 17) + ( this.is_song_available_for_adding_to_playlist(item) ? ' ✅':'')
        
        // var song_length = this.get_song_duration(item)
        var song_details = this.truncate(item['song_composer'], 19)/* + ' '+song_length */
        if(this.is_song_playing(item)){
            song_details = '▶ '+this.truncate(item['song_composer'], 19)/* + ' '+song_length */
        }
        
        if(this.state.selected_chart_song[object['e5_id']] == selection || (this.state.selected_chart_song[object['e5_id']] == null && index == 0)){
            return(
                <div onClick={() => this.when_chart_song_selected(selection, object)}>
                    {this.render_detail_item('3', {'title':song_title, 'details':song_details, 'size':'s'})}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '3px 5px 0px 5px'}}/>
                </div>
            )
        }
        else{
            return(
                <div onClick={() => this.when_chart_song_selected(selection, object)}>
                    {this.render_detail_item('3', {'title':song_title, 'details':song_details, 'size':'s'})}
                </div>
            )
        }
    }

    when_chart_song_selected(selection, object){
        var clone = structuredClone(this.state.selected_chart_song)
        clone[object['e5_id']] = selection
        this.setState({selected_chart_song: clone})
    }

















    render_post_awards(object){
        var he = this.props.height-47
        return(
            <div>
                <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
                    <div style={{ 'overflow-y': 'auto', height: he, padding:'5px 0px 5px 0px'}}>
                        {this.render_award_top_title(object)}
                        <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '10px 20px 10px 20px'}}/>
                        {this.render_award_items(object)}
                    </div>
                </div>
            </div> 
        )
    }

    render_award_top_title(object){
        // var object = this.get_post_items()[this.props.selected_audio_item];
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2524']/* 'In ' */+object['id'], 'details':this.props.app_state.loc['2525']/* 'Awards.' */, 'size':'l'})} 
            </div>
        )
    }

    render_award_items(object){
        var middle = this.props.height-100;
        var items = [].concat(this.get_post_awards(object))

        if(items.length == 0){
            items = [0,1]
            return(
                <div>
                    <div style={{overflow: 'auto', maxHeight: middle}}>
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {items.map((item, index) => (
                                <li style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                    {this.props.app_state.award_data[object['id']] == null ? this.render_small_skeleton_object() : this.render_small_empty_object()}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )
        }else{
            return(
                <div style={{overflow: 'auto', maxHeight: middle}}>
                    <Virtuoso
                        style={{ height: middle }}
                        totalCount={items.length}
                        itemContent={(index) => {
                            const item = items[index]
                            return (
                                <div>
                                    <AnimatePresence initial={true} mode="popLayout">
                                        <motion.div key={item['message_id']} initial={{ opacity: 0, scale:0.95 }} animate={{ opacity: 1, scale:1 }} exit={{ opacity: 0, scale:0.95 }}  transition={{ duration: 0.3 }} style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                            <div style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
                                                <div>
                                                    {this.render_detail_item('3', {'title':item['selected_tier_object']['label']['title']+' x'+item['multiplier'], 'details':item['entered_message'], 'size':'l'})}
                                                    <div style={{height: 1}}/>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            );
                        }}
                    />
                </div>
            )
        }
    }

    get_post_awards(object){
        // var object = this.get_post_items()[this.props.selected_audio_item];
        if(this.props.app_state.award_data[object['id']] == null) return []
        return this.props.app_state.award_data[object['id']]
    }












    render_post_responses(object){
        var he = this.props.height-100
        if(this.get_focused_message(object) != null) he = this.props.height-165;
        he = he+30-(this.state.text_input_field_height == null ? 30 : 
            (this.state.text_input_field_height < 30 ? 30 : this.state.text_input_field_height));
        var side_buttons_margin_top = (this.state.text_input_field_height == null ? 0 : 
            (this.state.text_input_field_height-35 < 0 ? 0 : this.state.text_input_field_height-35))
        var size = this.props.screensize
        var ww = this.state.screen_width - 50
        return(
            <div>
                <div style={{ 'background-color': 'transparent', 'border-radius': '15px','margin':'0px 0px 0px 0px', 'padding':'0px 0px 0px 0px'}}>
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
                        <div>
                            <div style={{'position': 'relative', 'width':45, 'height':45, 'padding':'0px 0px 0px 0px'}} onClick={()=> this.when_circle_clicked(object)}>
                                <img alt="" src={this.props.app_state.static_assets['e5_empty_icon3']} style={{height:45, width:'auto', 'z-index':'1' ,'position': 'absolute'}}/>
                            </div>
                        </div>
                    </div>
                    <div style={{width:10}}/>
                    <div style={{'margin': '0px 0px 0px 0px', width:ww-65}}>
                        <TextInput ref={(el) => (this.message_input = el)}  font={this.props.app_state.font} height={20} placeholder={this.props.app_state.loc['1039']/* 'Enter Message...' */} when_text_input_field_changed={this.when_entered_text_input_field_changed.bind(this)} when_text_input_field_height_changed={this.when_text_input_field_height_changed.bind(this)} text={this.state.entered_text} theme={this.props.theme} when_enter_tapped={() => this.add_message_to_stack(object)}/>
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
        var comments_disabled_option = this.get_selected_item2(object['ipfs'].get_disabled_comments_section, 'e')
        var posts_author = object['author']
        var me = this.props.app_state.user_account_id[object['e5']]
        if(comments_disabled_option == 1 && me != posts_author){
            this.props.notify(this.props.app_state.loc['2759']/* The comment section has been disabled by the posts author. */, 4500)
            return
        }
        var focused_message_id = this.get_focused_message(object) != null ? this.get_focused_message(object) : 0
        this.props.show_add_comment_bottomsheet(object, focused_message_id, 'audio', null, this.state.entered_text)
    }


    render_top_title(object){
        // var object = this.get_post_items()[this.props.selected_audio_item];
        var top_title = object['ipfs'] == null ? '': object['ipfs'].entered_title_text
        var objectid = this.is_post_anonymous(object) ? '???' : object['id']
        return(
            <div style={{padding:'5px 5px 5px 5px'}}>
                {this.render_detail_item('3', {'title':this.props.app_state.loc['2524']/* 'In ' */+objectid, 'details':this.truncate(top_title, 400), 'size':'l'})} 
            </div>
        )
    }

    constructor(props) {
        super(props);
        this.messagesEnd = React.createRef();
        this.has_user_scrolled = {}
        this.screen = React.createRef()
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
            this.setState({screen_width: this.screen.current.offsetWidth})
        }
    }

    get_previous_state_messages(prevProps){
        var object = this.get_item_in_array(this.get_audio_items(), this.props.selected_audio_item);
        if(object == null) return [];
        const chain_messages = prevProps.app_state.object_messages[object['e5_id']] == null ? [] : prevProps.app_state.object_messages[object['e5_id']]
        const socket_messages = prevProps.app_state.socket_object_messages[object['e5_id']] == null ? [] : prevProps.app_state.socket_object_messages[object['e5_id']]
        const all_messages = this.sortByAttributeDescending(chain_messages.concat(socket_messages), 'time')
        const items = this.filter_messages_for_blocked_accounts(all_messages)
        var stacked_items = [].concat(this.get_stacked_items2(object, prevProps)).reverse()
        return stacked_items.concat(items)
    }

    get_stacked_items2(object, prevProps){
        // var object = this.get_post_items()[this.props.selected_audio_item];
        var convo_id = object['id']

        var stack = prevProps.app_state.stack_items
        var stacked_items = []
        for(var i=0; i<stack.length; i++){
            if(stack[i].type == this.props.app_state.loc['1593cc']/* 'audio-messages' */){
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

    get_message_count(){
        var object = this.get_item_in_array(this.get_audio_items(), this.props.selected_audio_item);
        if(object == null) return [];
        var items = [].concat(this.get_convo_messages(object)).reverse()
        var stacked_items = [].concat(this.get_stacked_items(object)).reverse()
        return stacked_items.concat(items)
    }

    render_sent_received_messages(object, he){
        // var middle = this.props.height-240;
        // if(this.get_focused_message(object) != null) middle = this.props.height-290
        var middle = he - 100
        // if(this.get_focused_message(object) != null) middle = he - 185
        var items = [].concat(this.get_convo_messages(object))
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
                    <div onScroll={event => this.handleScroll(event, object)} style={{overflow: 'hidden', height: middle}} >
                        <ul style={{ 'padding': '0px 0px 0px 0px'}}>
                            {this.render_messages(final_items, object, middle)}
                            <div ref={this.messagesEnd} style={{display:'none'}}/>
                        </ul>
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
                                    {this.props.app_state.object_messages[object['e5_id']]  == null || this.props.app_state.socket_object_messages[object['e5_id']] == null? this.render_small_skeleton_object() : this.render_small_empty_object()}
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
                        initialTopMostItemIndex={items.length-1}
                        totalCount={items.length}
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
                                this.has_user_scrolled[this.props.selected_audio_item] = true;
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
                    </VList> */}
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

    focus_message(item, object){
        var clone = JSON.parse(JSON.stringify(this.state.focused_message))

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

    unfocus_message(object){
        var clone = JSON.parse(JSON.stringify(this.state.focused_message))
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
        // var object = this.get_post_items()[this.props.selected_audio_item];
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
                            action: () => this.props.delete_message_from_stack(item, this.props.app_state.loc['1593cc']/* 'audio-messages' */)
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
                            <img alt="" src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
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
                                    <p className="fw-bold" style={{'color': this.props.theme['primary_text_color'], 'font-size': '14px', 'margin':'0px'}} onClick={()=>this.props.add_id_to_contacts(item['sender'], item, object)}>{this.get_sender_title_text(item, object)}</p>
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
                            {/* <p style={{'font-size': '8px','color': this.props.theme['primary_text_color'],'margin': '1px 0px 0px 0px','font-family': this.props.app_state.font,'text-decoration': 'none', 'white-space': 'pre-line'}} className="fw-bold">{this.get_message_replies(item, object).length} {this.props.app_state.loc['1693']}</p> */}
                            {this.get_then_render_my_awards(item, object)}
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
        var leetspeek = result_string.match(/\b[a-zA-Z]*[0-9@!$%^&*()_\-+=?/\\#.,';:"`~|<>]+[a-zA-Z]*\b/g) || []
        leetspeek.forEach(phrase => {
            if(isNaN(phrase)) result_string = result_string.replace(phrase, phrase[0] + '?'.repeat(phrase.length - 1))
        });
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
            return ;
        }else{
            return word
        }
    }

    when_e5_link_tapped(id){
        this.props.when_e5_link_tapped(id)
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

    truncate(source, size) {
        var firstLine = source.includes("\n") ? source.split("\n")[0] : source;
        return firstLine.length > size ? firstLine.slice(0, size - 1) + "…" : firstLine;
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
        // var object = this.get_post_items()[this.props.selected_audio_item];
        if(item['sender'] == this.props.app_state.user_account_id[item['sender_e5']]){
            return this.props.app_state.loc['1694']/* 'You' */
        }else{
            const bucket = this.get_all_sorted_objects_mappings(this.props.app_state.alias_bucket)
            var alias = (bucket[item['sender']] == null ? item['sender'] : bucket[item['sender']])
            if(object['event'].returnValues.p5 == item['sender'] && !this.is_post_anonymous(object)){
                alias = alias+' • '+this.props.app_state.loc['2064c']/* 'Creator' */
            }
            return alias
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

    get_stacked_items(object){
        // var object = this.get_post_items()[this.props.selected_audio_item];
        var convo_id = object['id']

        var stack = this.props.app_state.stack_items
        var stacked_items = []
        for(var i=0; i<stack.length; i++){
            if(stack[i].type == this.props.app_state.loc['1593cc']/* 'audio-messages' */){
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
        // var object = this.get_post_items()[this.props.selected_audio_item];
        return this.state.focused_message[object['id']]
    }

    when_entered_text_input_field_changed(text){
        if(text.length > this.props.app_state.max_input_text_length){
            var object = this.is_object_playlist() ? this.get_item_in_playlists(this.get_audio_items(), this.props.selected_audio_item) : this.get_item_in_array(this.get_audio_items(), this.props.selected_audio_item);

            this.show_add_comment_bottomsheet(object)
        }else{
            this.setState({entered_text: text})
        }
        
    }

    add_message_to_stack(object){
        var message = this.state.entered_text.trim()
        var message_id = Date.now()
        var focused_message_id = this.get_focused_message(object) != null ? this.get_focused_message(object)['message_id'] : 0

        var comments_disabled_option = this.get_selected_item2(object['ipfs'].get_disabled_comments_section, 'e')
        var posts_author = object['author']
        var me = this.props.app_state.user_account_id[object['e5']]
        if(comments_disabled_option == 1 && me != posts_author){
            this.props.notify(this.props.app_state.loc['2759']/* The comment section has been disabled by the posts author. */, 4500)
            return
        }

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
            this.props.notify(this.props.app_state.loc['1695']/* 'type something first' */, 600)
        }
        else if(this.props.app_state.user_account_id[this.props.app_state.selected_e5] == 1){
            this.props.notify(this.props.app_state.loc['1696']/* 'You need to make at least 1 transaction to participate.' */, 1200)
        }
        else{
            const my_country =  this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address] != null ? this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address].my_original_country : this.props.app_state.device_country;

            const my_city = this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address] != null ? this.props.app_state.obligation_subscriptions[this.props.app_state.accounts[this.props.app_state.selected_e5].address].my_original_city : this.props.app_state.device_city;
        
            var tx = {'id':object['id'], type:'message', entered_indexing_tags:['send', 'message'], 'message':message, 'sender':this.props.app_state.user_account_id[this.props.app_state.selected_e5], 'time':Date.now()/1000, 'message_id':message_id, 'focused_message_id':focused_message_id, 'e5':object['e5'], 'sender_e5':this.props.app_state.selected_e5, 'lan':this.props.app_state.device_language, 'markdown':'', my_country, my_city}

            this.props.add_audio_reply_to_stack(tx)

            this.setState({entered_text:'', text_input_field_height: 30})
            this.message_input.setState({set_text: ''})
            // this.props.notify(this.props.app_state.loc['1697']/* 'Message added to stack.' */, 1600)
            
            if (this.messagesEnd.current){
                this.messagesEnd.current?.scrollIntoView({ behavior: 'smooth' })
            }

            if(this.get_focused_message(object) != null){
                this.unfocus_message(object)
            }
        }
    }

    render_focus_list(object){
        // var object = this.get_post_items()[this.props.selected_audio_item];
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
        // var object = this.get_post_items()[this.props.selected_audio_item];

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
                                    <motion.div key={item['message_id']} initial={{ opacity: 0, scale:0.95 }} animate={{ opacity: 1, scale:1 }} exit={{ opacity: 0, scale:0.95 }} layout={true} transition={{ duration: 0.3 }} style={{'padding': '2px 5px 2px 5px'}} onClick={()=>console.log()}>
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
        if(item_id == '3' || item_id == '7' || item_id == '8'|| item_id == '9' || item_id == '11' || item_id == '12' || item_id == '13' || item_id == '14') uploaded_data = this.props.app_state.uploaded_data

        var censor_list = this.props.app_state.censored_keyword_phrases.concat(this.props.app_state.censored_keywords_by_my_following)

        var rating_denomination = this.props.app_state.rating_denomination == this.props.app_state.loc['1593hj']/* percentage */ ? 'percentage' : 'score'

        return(
            <div>
                <ViewGroups token_name_thumbnail_directory={this.props.app_state?.token_name_thumbnail_directory} e5s={this.props.app_state?.e5s} show_account_details={this.props.show_account_details.bind(this)}  show_view_iframe_link_bottomsheet={this.props.show_view_iframe_link_bottomsheet.bind(this)} uploaded_data={uploaded_data} graph_type={this.props.app_state.graph_type} font={this.props.app_state.font} item_id={item_id} object_data={object_data} theme={this.props.theme} width={width} show_images={this.props.show_images.bind(this)} when_e5_link_tapped={this.props.when_e5_link_tapped.bind(this)} censored_keyword_phrases={censor_list} select_deselect_tag={this.props.select_deselect_tag.bind(this)} rating_denomination={rating_denomination}
                />
            </div>
        )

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




export default AudioDetailSection;